import { expect, it, vi } from 'vitest';
import { createLookup, peoplePage } from '../../demo/people.js';

it('matches a trimmed name or email without interpreting the search as a pattern', () => {
  const ada = { items: [['Ada Lovelace', 'ada@example.org']], hasMore: false };
  expect(peoplePage('  loVeLace ', 0)).toEqual(ada);
  expect(peoplePage('ADA@', 0)).toEqual(ada);
  expect(peoplePage('.*', 0)).toEqual({ items: [], hasMore: false });
});

it('appends each page once and stops at the last person', async () => {
  const load = vi.fn(peoplePage);
  const names = [];
  const lookup = createLookup(load, (rows) => names.push(...rows.map(([name]) => name)));
  await lookup.search('@example');
  expect(names).toHaveLength(4);
  await Promise.all([lookup.more(), lookup.more()]);
  expect(names).toHaveLength(8);
  await lookup.more();
  await lookup.more();
  expect(load.mock.calls).toEqual([
    ['@example', 0],
    ['@example', 4],
    ['@example', 8],
  ]);
  expect(new Set(names).size).toBe(10);
  expect(names.at(-1)).toBe('Radia Perlman');
});

it('ignores older replies, including an outstanding page after dismissal', async () => {
  const pending = [];
  const append = vi.fn();
  const lookup = createLookup(
    (query, offset) =>
      new Promise((resolve) => {
        pending.push(() => resolve(peoplePage(query, offset)));
      }),
    append
  );
  const previous = lookup.search('ada');
  const current = lookup.search('@');
  pending[1]();
  await current;
  pending[0]();
  await previous;
  expect(append).toHaveBeenCalledTimes(1);
  expect(append.mock.calls[0][0]).toEqual(peoplePage('@', 0).items);

  const next = lookup.more();
  lookup.close();
  pending[2]();
  await next;
  expect(append).toHaveBeenCalledTimes(1);
});

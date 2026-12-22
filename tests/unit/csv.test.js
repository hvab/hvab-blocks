import { describe, expect, it } from 'vitest';
import { csvState } from '../../demo/csv.js';

describe('CSV picker and drop', () => {
  it.each([
    ['orders.CsV', '', 'valid'],
    ['orders.csv', 'application/vnd.ms-excel', 'valid'],
    ['orders', 'text/csv', 'valid'],
    ['orders.csv.txt', '', 'invalid'],
    ['orderscsv', 'text/plain', 'invalid'],
  ])('classifies %s (%s)', (name, type, expected) => {
    expect(csvState([new File([], name, { type })])).toBe(expected);
  });

  it('waits for names when MIME alone cannot decide', () => {
    expect(csvState([{ type: 'text/csv' }])).toBe('valid');
    expect(csvState([{ type: '' }])).toBeNull();
    expect(csvState([{ type: 'text/plain' }])).toBeNull();
    expect(csvState([])).toBeNull();
  });

  it('rejects multiple files before and after drop', () => {
    expect(csvState([{ type: 'text/csv' }, { type: '' }])).toBe('invalid');
    expect(csvState([new File([], 'a.csv'), new File([], 'b.csv')])).toBe('invalid');
  });
});

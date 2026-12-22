const people = [
  ['Ada Lovelace', 'ada@example.org'],
  ['Alan Turing', 'alan@example.org'],
  ['Barbara Liskov', 'barbara@example.org'],
  ['Donald Knuth', 'donald@example.org'],
  ['Edsger Dijkstra', 'edsger@example.org'],
  ['Grace Hopper', 'grace@example.org'],
  ['Katherine Johnson', 'katherine@example.org'],
  ['Margaret Hamilton', 'margaret@example.org'],
  ['Mary Jackson', 'mary@example.org'],
  ['Radia Perlman', 'radia@example.org'],
];

export function peoplePage(query, offset) {
  const term = query.trim().toLowerCase();
  const matches = people.filter((person) => person.some((value) => value.toLowerCase().includes(term)));
  const items = matches.slice(offset, offset + 4);
  return { items, hasMore: offset + items.length < matches.length };
}

// A new search or a dismissal invalidates every outstanding page, even for the same query.
export function createLookup(loadPage, append) {
  let current;

  async function more() {
    const request = current;
    if (!request?.hasMore || request.loading) return;
    request.loading = true;
    const page = await loadPage(request.query, request.offset);
    if (current !== request) return;
    request.loading = false;
    request.offset += page.items.length;
    request.hasMore = page.hasMore;
    append(page.items, request);
  }

  return {
    search(query) {
      current = { query, offset: 0, hasMore: true };
      return more();
    },
    more,
    close() {
      current = null;
    },
  };
}

import { expect, test } from 'vitest';
import { entries } from '../src/data/portfolio';
import { createSearch } from '../src/lib/search';
const ids = (q: string) => createSearch(entries)(q).map(e => e.id);
test('matches aliases, typos and symbols', () => {
  expect(ids('drone')).toContain('drone-search');
  expect(ids('pyhton')).toContain('drone-search');
  expect(ids('C#')).toContain('vr-development');
  expect(ids('AI')).toContain('interests');
  expect(ids('zzzz')).toEqual([]);
});

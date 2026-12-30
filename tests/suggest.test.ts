import { expect, test } from 'vitest';
import { entries } from '../src/data/portfolio';
import { createSearch } from '../src/lib/search';
import { defaultKeywords, keywords, suggest } from '../src/lib/suggest';

test('suggests keywords for partial and misspelled input', () => {
  expect(suggest(entries, '')).toEqual(defaultKeywords);
  expect(suggest(entries, 'py')).toEqual(['Python', 'PyBullet']);
  expect(suggest(entries, 'pyhton')).toContain('Python');
  expect(suggest(entries, 'zzzz')).toEqual([]);
});

test('every keyword leads to at least one result', () => {
  const search = createSearch(entries);
  for (const k of [...keywords(entries), ...defaultKeywords]) {
    expect(search(k), k).not.toHaveLength(0);
  }
});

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

test('matches two-letter beginnings', () => {
  expect(ids('py')).toContain('drone-search');
});

test('does not treat "Resume" as a typo for another word', () => {
  expect(ids('Resume')).toEqual(['contact']);
});

test('lists projects first for "project" and "projects"', () => {
  for (const q of ['project', 'projects']) {
    expect(ids(q).slice(0, 2)).toEqual(['drone-search', 'vr-development']);
  }
});

test('finds coursework and personal information', () => {
  expect(ids('relevant coursework')).toEqual(['education']);
  expect(ids('personal information')[0]).toBe('about');
});

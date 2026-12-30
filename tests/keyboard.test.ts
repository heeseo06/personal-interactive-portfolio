import { expect, test } from 'vitest';
import { screenKey, typeKey } from '../src/lib/keyboard';

test('types at the cursor and over a selection', () => {
  expect(typeKey('c', 1, 1, '+')).toEqual({ value: 'c+', caret: 2 });
  expect(typeKey('ab', 1, 1, 'Space')).toEqual({ value: 'a b', caret: 2 });
  expect(typeKey('abc', 0, 3, 'x')).toEqual({ value: 'x', caret: 1 });
});

test('Backspace deletes one character or the selection', () => {
  expect(typeKey('abc', 2, 2, 'Backspace')).toEqual({ value: 'ac', caret: 1 });
  expect(typeKey('abc', 1, 3, 'Backspace')).toEqual({ value: 'a', caret: 1 });
  expect(typeKey('', 0, 0, 'Backspace')).toEqual({ value: '', caret: 0 });
});

test('matches physical keys to on-screen keys', () => {
  expect(screenKey('P')).toBe('p');
  expect(screenKey(' ')).toBe('Space');
  expect(screenKey('#')).toBe('#');
  expect(screenKey('Enter')).toBe('Enter');
  expect(screenKey('Tab')).toBeUndefined();
});

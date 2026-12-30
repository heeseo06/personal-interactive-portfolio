import { expect, test } from 'vitest';
import { pressKey, rows } from '../src/lib/keyboard';

const key = (code: string) => rows.flat().find(k => k.code === code)!;

test('every row is 16 units wide and every key is unique', () => {
  for (const row of rows) expect(row.reduce((sum, k) => sum + k.width, 0)).toBe(16);
  expect(new Set(rows.flat().map(k => k.code)).size).toBe(rows.flat().length);
});

test('types with Shift and Caps Lock', () => {
  expect(pressKey(key('Digit3'), 'c', 1, 1, true)).toEqual({ value: 'c#', caret: 2 });
  expect(pressKey(key('Equal'), 'c+', 2, 2, true)).toEqual({ value: 'c++', caret: 3 });
  expect(pressKey(key('KeyA'), '', 0, 0, false, true)?.value).toBe('A');
  expect(pressKey(key('Digit1'), '', 0, 0, false, true)?.value).toBe('1');
});

test('edits and moves the cursor', () => {
  expect(pressKey(key('Backspace'), 'abc', 2, 2)).toEqual({ value: 'ac', caret: 1 });
  expect(pressKey(key('Delete'), 'abc', 1, 1)).toEqual({ value: 'ac', caret: 1 });
  expect(pressKey(key('ArrowLeft'), 'abc', 2, 2)).toEqual({ value: 'abc', caret: 1 });
  expect(pressKey(key('ControlLeft'), 'abc', 2, 2)).toBeUndefined();
});

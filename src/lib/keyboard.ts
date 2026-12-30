export const rows = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Backspace'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'Enter'],
  ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '+', '#'],
  ['Space'],
];

// The text and cursor position after typing a key over the selection from start to end.
export function typeKey(value: string, start: number, end: number, key: string) {
  if (key === 'Backspace') {
    const from = start === end ? Math.max(start - 1, 0) : start;
    return { value: value.slice(0, from) + value.slice(end), caret: from };
  }
  const text = key === 'Space' ? ' ' : key;
  return { value: value.slice(0, start) + text + value.slice(end), caret: start + text.length };
}

// The on-screen key that matches a physical key (KeyboardEvent.key), if there is one.
export function screenKey(key: string): string | undefined {
  if (key === ' ') return 'Space';
  const name = key.length === 1 ? key.toLowerCase() : key;
  return rows.flat().includes(name) ? name : undefined;
}

// code matches KeyboardEvent.code, so a physical key lights up whatever it types.
export type Key = { code: string; label: string; width: number; char?: string; shifted?: string; name?: string };

const key = (code: string, label: string, width = 1, name?: string): Key => ({ code, label, width, name });
const symbol = (code: string, char: string, shifted: string): Key => ({ code, label: `${shifted}\n${char}`, width: 1, char, shifted });
const digits = (chars: string, shifted: string) => [...chars].map((c, i) => symbol(`Digit${c}`, c, shifted[i]));
const letters = (chars: string): Key[] => [...chars].map(c => ({ code: `Key${c.toUpperCase()}`, label: c, width: 1, char: c, shifted: c.toUpperCase() }));

// A 75% layout. Every row is 16 units wide.
export const rows: Key[][] = [
  [key('Escape', 'Esc'), ...Array.from({ length: 12 }, (_, i) => key(`F${i + 1}`, `F${i + 1}`)), key('PrintScreen', 'PrtSc'), key('Insert', 'Ins'), key('Delete', 'Del')],
  [symbol('Backquote', '`', '~'), ...digits('1234567890', '!@#$%^&*()'), symbol('Minus', '-', '_'), symbol('Equal', '=', '+'), key('Backspace', 'Backspace', 2), key('Home', 'Home')],
  [key('Tab', 'Tab', 1.5), ...letters('qwertyuiop'), symbol('BracketLeft', '[', '{'), symbol('BracketRight', ']', '}'), { ...symbol('Backslash', '\\', '|'), width: 1.5 }, key('PageUp', 'PgUp')],
  [key('CapsLock', 'Caps', 1.75), ...letters('asdfghjkl'), symbol('Semicolon', ';', ':'), symbol('Quote', "'", '"'), key('Enter', 'Enter', 2.25), key('PageDown', 'PgDn')],
  [key('ShiftLeft', 'Shift', 2.25), ...letters('zxcvbnm'), symbol('Comma', ',', '<'), symbol('Period', '.', '>'), symbol('Slash', '/', '?'), key('ShiftRight', 'Shift', 1.75), key('ArrowUp', '↑', 1, 'Up arrow'), key('End', 'End')],
  [key('ControlLeft', 'Ctrl', 1.25), key('MetaLeft', 'Win', 1.25), key('AltLeft', 'Alt', 1.25), { code: 'Space', label: '', name: 'Space', width: 6.25, char: ' ', shifted: ' ' }, key('AltRight', 'Alt'), key('Fn', 'Fn'), key('ControlRight', 'Ctrl'), key('ArrowLeft', '←', 1, 'Left arrow'), key('ArrowDown', '↓', 1, 'Down arrow'), key('ArrowRight', '→', 1, 'Right arrow')],
];

// The text and cursor position after clicking an on-screen key, with the text
// from start to end selected. Returns undefined for keys that do not edit.
export function pressKey(key: Key, value: string, start: number, end: number, shift = false, caps = false) {
  const to = (value: string, caret: number) => ({ value, caret });
  const replace = (from: number, until: number, text = '') => to(value.slice(0, from) + text + value.slice(until), from + text.length);
  const selected = start !== end;

  if (key.char !== undefined) {
    // Caps Lock affects letters only, and Shift reverses it.
    const upper = /^[a-z]$/.test(key.char) ? shift !== caps : shift;
    return replace(start, end, upper ? key.shifted : key.char);
  }
  switch (key.code) {
    case 'Backspace': return replace(selected ? start : Math.max(start - 1, 0), end);
    case 'Delete': return replace(start, selected ? end : end + 1);
    case 'Escape': return to('', 0);
    case 'ArrowLeft': return to(value, selected ? start : Math.max(start - 1, 0));
    case 'ArrowRight': return to(value, selected ? end : Math.min(end + 1, value.length));
    case 'Home': return to(value, 0);
    case 'End': return to(value, value.length);
  }
}

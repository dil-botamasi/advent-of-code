import assert from 'node:assert';
import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

export function press(button: string, value: number) {
  const but = button.slice(1, -1);
  switch (but[0]) {
    case '*': {
      const a = Number(but.slice(1));
      assert(!isNaN(a));
      return a * value;
    }
    case '/': {
      const a = Number(but.slice(1));
      assert(!isNaN(a));
      return Math.floor(value / a);
    }
    case 'o': {
      assert(but === 'oct');
      return parseInt(value.toString(8));
    }
    case 'b': {
      assert(but === 'bksp');
      return Number(value.toString().slice(0, -1) || 0);
    }
    default: {
      if (but.includes('->')) {
        const [a, b] = but.split('->').map(Number);
        assert(!isNaN(a) && !isNaN(b));
        return Number(value.toString().replaceAll(a.toString(), b.toString()));
      } else {
        const a = Number(but);
        assert(!isNaN(a));
        return Number(value.toString() + a.toString());
      }
    }
  }
}

export function union<T>(target: Set<T>, source: Set<T>): Set<T> {
  for (const val of source) {
    target.add(val);
  }
  return target;
}

export function intersection<T>(a: Set<T>, b: Set<T>): Set<T> {
  const result = new Set<T>();
  for (const val of a) {
    if (b.has(val)) {
      result.add(val);
    }
  }
  return result;
}

export function difference<T>(a: Set<T>, b: Set<T>): Set<T> {
  const result = new Set<T>();
  for (const val of a) {
    if (!b.has(val)) {
      result.add(val);
    }
  }
  return result;
}

const buttons = input.split(' ');

const seen = new Set<number>([0]);
let toDiscover = new Set<number>([0]);

while (toDiscover.size > 0) {
  const discovered = discover(toDiscover);

  toDiscover = difference(discovered, seen);

  union(seen, discovered);
}

console.log([...seen].reduce((sum, val) => sum + val, 0));
// 9431 too low

function discover(start: Set<number>) {
  const discovered = new Set<number>();

  for (const val of start.values()) {
    buttons.forEach((but) => {
      const newVal = press(but, val);
      discovered.add(newVal > 9999 ? val : newVal);
    });
  }

  return discovered;
}

import assert from 'node:assert';
import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

const buttons = input.split(' ');

let values = new Set<number>([0]);

for (let i = 0; i < 3; i++) {
  const reachable = new Set<number>();
  for (const val of values.values()) {
    buttons.forEach((but) => reachable.add(press(but, val)));
  }
  values = reachable;
}

console.log([...values].reduce((sum, val) => sum + val, 0));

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

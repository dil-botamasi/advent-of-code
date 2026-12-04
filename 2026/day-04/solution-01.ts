import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

const barcodes = input.split('\n');

let num = 0;

for (const barcode of barcodes) {
  let command = '';
  for (let i = 0; i < barcode.length; i++) {
    command = barcode.slice(0, i + 1);

    try {
      const result = processBarcodeSection(i, barcode, command);
      if (result !== null) {
        num += command.length;
        break;
      }
    } catch (e) {
      // oh no means the current command did not work, lets just continue with the next guess
      if (!(e instanceof Error && e.message === 'oh no')) {
        throw e;
      }
    }
  }
}

console.log(num);

function processBarcodeSection(i: number, barcode: string, command: string) {
  for (let j = i + 1; j < barcode.length; j += command.length) {
    const nextSection = barcode.slice(j, j + command.length);

    command = match(command, nextSection);
  }
  return command;
}

function match(command: string, barcode: string) {
  let code = command;
  for (let i = 0; i < barcode.length; i++) {
    if (barcode[i] === '?') {
      continue;
    }

    if (code[i] === '?') {
      code = setCharacter(code, i, barcode[i]);
    }

    if (barcode[i] !== code[i]) {
      throw new Error('oh no');
    }
  }
  return code;
}

function setCharacter(str: string, index: number, char: string) {
  return str.slice(0, index) + char + str.slice(index + 1);
}

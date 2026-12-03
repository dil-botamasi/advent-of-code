import assert from 'node:assert';
import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

const lines = input.split('\n');

const trees: Point[] = [];

class Point {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

function rotate(a: Point) {
  return new Point(a.y, -a.x);
}

function sub(a: Point, b: Point) {
  return new Point(a.x - b.x, a.y - b.y);
}

function add(a: Point, b: Point) {
  return new Point(a.x + b.x, a.y + b.y);
}

function comparePoints(a: Point, b: Point) {
  if (a.x !== b.x) {
    return a.x - b.x;
  }
  return a.y - b.y;
}

for (let y = 0; y < lines.length; y++) {
  for (let x = 0; x < lines[y].length; x++) {
    if (lines[y][x] === '#') {
      trees.push(new Point(x, y));
    }
  }
}

let num = 0;

const rectangles = new Set();

for (let i = 0; i < trees.length; i++) {
  const a = trees[i];
  for (let j = 0; j < trees.length; j++) {
    if (i === j) {
      continue;
    }

    const b = trees[j];
    let vector = rotate(sub(a, b));
    const c = add(a, vector);

    if (lines?.[c.y]?.[c.x] !== '#') {
      continue;
    }

    const d = add(b, vector);

    if (lines?.[d.y]?.[d.x] === '#') {
      num++;
      rectangles.add(JSON.stringify(...[[a, b, c, d].sort(comparePoints)]));
    }
  }
}

console.log(rectangles.size);

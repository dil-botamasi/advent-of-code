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

function getDistance(a: Point, b: Point) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

for (let y = 0; y < lines.length; y++) {
  for (let x = 0; x < lines[y].length; x++) {
    if (lines[y][x] === '#') {
      trees.push(new Point(x, y));
    }
  }
}

let num = 0;

for (let i = 0; i < trees.length - 3; i++) {
  const a = trees[i];
  for (let j = i + 1; j < trees.length - 2; j++) {
    const b = trees[j];
    for (let k = j + 1; k < trees.length - 1; k++) {
      const c = trees[k];
      for (let l = k + 1; l < trees.length; l++) {
        const d = trees[l];
        if (isSquare([a, b, c, d])) {
          console.log(a, b, c, d);

          num++;
        }
      }
    }
  }
}

console.log(num);

function isRectangle(points: [Point, Point, Point, Point]) {
  return (
    isHorizontal(points[0], points[1]) &&
    isHorizontal(points[2], points[3]) &&
    isVertical(points[0], points[2]) &&
    isVertical(points[1], points[3])
  );
}

function isSquare(points: [Point, Point, Point, Point]) {
  const dist = getDistance(points[0], points[1]);
  return (
    isRectangle(points) &&
    getDistance(points[1], points[3]) === dist &&
    getDistance(points[3], points[2]) === dist &&
    getDistance(points[2], points[0]) === dist
  );
}

function isVertical(a: Point, b: Point) {
  return a.x === b.x;
}

function isHorizontal(a: Point, b: Point) {
  return a.y === b.y;
}

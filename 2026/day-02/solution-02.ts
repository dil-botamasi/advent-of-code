import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

const program = input.split('');

const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

function highlightNth(str: string, n: number): string {
  // n is 0-based
  if (n < 0 || n >= str.length) return str;
  return str.slice(0, n) + YELLOW + str[n] + RESET + str.slice(n + 1);
}
//roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v'];

let totalDistance = 0;

// while (program.length > 0) {
//   const distances = program.map((nextWaypoint,i) => {
//     const numOfNextWaypoint = waypoints.indexOf(nextWaypoint);
//     const num = totalDistance % waypoints.length;
//     const distance =
//       (numOfNextWaypoint - num + waypoints.length) % waypoints.length;
//     const jump = distance ? distance : waypoints.length;
//     return [jump, i];
//   });

//   distances.sort((a,b)=>b[0]-a[0]);
// 	const [jump, i] = distances.shift()!;
// 	console.log(program[i]);

// 	program.splice(i, 1);
//   totalDistance += jump;
// }

const help = ['o', 'y', 'g', 'b', 'v', 'r'];
let altprogram = program.sort((a, b) => {
  const ai = help.indexOf(a);
  const bi = help.indexOf(b);
  return bi - ai;
});

for (let i = 0; i < altprogram.length; i++) {
  const nextWaypoint = altprogram[i];
  const numOfNextWaypoint = waypoints.indexOf(nextWaypoint);
  const num = totalDistance % waypoints.length;
  const distance =
    (numOfNextWaypoint - num + waypoints.length) % waypoints.length;
  const jump = distance ? distance : waypoints.length;
  // console.log(highlightNth(waypoints.join('').repeat(10),totalDistance))
  // console.log(nextWaypoint);
  totalDistance += jump;
}

console.log(totalDistance);

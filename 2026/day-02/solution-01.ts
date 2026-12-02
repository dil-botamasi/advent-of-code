import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

const YELLOW = "\x1b[33m";
const RESET = "\x1b[0m";

function highlightNth(str: string, n: number): string {
  // n is 0-based
  if (n < 0 || n >= str.length) return str;
  return str.slice(0, n) + YELLOW + str[n] + RESET + str.slice(n + 1);
}
//roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v'];

let totalDistance = 0;

for (let i = 0; i < input.length; i++) {
	const nextWaypoint = input[i];
	const numOfNextWaypoint = waypoints.indexOf(nextWaypoint);
	const num = totalDistance % waypoints.length;
	const distance = (numOfNextWaypoint - num + waypoints.length) % waypoints.length;
	const jump = distance ? distance : waypoints.length;
	// console.log(highlightNth(waypoints.join('').repeat(10),totalDistance))
	// console.log(nextWaypoint);
	totalDistance += jump;
}

console.log(totalDistance);

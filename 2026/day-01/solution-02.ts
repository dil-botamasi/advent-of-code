import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');

const ids = input.split('\n').map(Number);

const idCountMap: {[id: number]:number} = {};

for (let i = 0; i < ids.length; i++) {
	const id = ids[i];

	idCountMap[id] ? idCountMap[id]++ : idCountMap[id] = 1;
}

const sorted = Object.entries(idCountMap).sort((a, b) => a[1] - b[1])

console.log(+sorted[0][0] * +sorted[1][0] * +sorted[2][0]);

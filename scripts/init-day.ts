import { mkdir, readdir, writeFile } from 'node:fs/promises';

// Usage: node scripts/init-day.ts [year] [day]
// Without arguments, initializes the day after the latest existing one
// in the current year's folder (day 1 if the folder doesn't exist yet).

const root = new URL('../', import.meta.url);

const TEMPLATE = `import { readFile } from 'node:fs/promises';

const input = await readFile(new URL('./input.txt', import.meta.url), 'utf-8');
`;

const numericDirs = async (url: URL, pattern: RegExp) =>
  (await readdir(url, { withFileTypes: true }))
    .filter((e) => e.isDirectory())
    .map((e) => e.name.match(pattern))
    .filter((m) => m !== null)
    .map((m) => Number(m[1]))
    .sort((a, b) => a - b);

let year = process.argv[2] ? Number(process.argv[2]) : undefined;
let day = process.argv[3] ? Number(process.argv[3]) : undefined;

const currentYear = new Date().getFullYear();
year ??= currentYear;

if (!Number.isInteger(year) || year < 2015 || year > currentYear) {
  throw new Error(`Invalid year: ${year} (expected 2015-${currentYear})`);
}

if (day === undefined) {
  const yearUrl = new URL(`${year}/`, root);
  const days = await numericDirs(yearUrl, /^day-(\d{2})$/).catch(() => []);
  day = (days.at(-1) ?? 0) + 1;
}

if (!Number.isInteger(day) || day < 1 || day > 25) {
  throw new Error(`Invalid day: ${day}`);
}

const dir = new URL(
  `${year}/day-${String(day).padStart(2, '0')}/`,
  root,
);
await mkdir(dir, { recursive: true });

for (const file of ['solution-01.ts', 'solution-02.ts']) {
  // 'wx' fails rather than overwriting existing work
  await writeFile(new URL(file, dir), TEMPLATE, { flag: 'wx' });
}
await writeFile(new URL('input.txt', dir), '', { flag: 'a' });

console.log(`Initialized ${year} day ${day}`);

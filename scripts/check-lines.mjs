import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT = 150;
const roots = ['src', 'scripts', 'index.html', 'vite.config.ts', 'README.md'];
const walk = (path) =>
  statSync(path).isDirectory() ? readdirSync(path).flatMap((name) => walk(join(path, name))) : [path];
const tooLong = roots
  .flatMap(walk)
  .filter((file) => readFileSync(file, 'utf8').trimEnd().split('\n').length > LIMIT);

if (tooLong.length > 0) {
  console.error(`Files over ${LIMIT} lines:\n${tooLong.join('\n')}`);
  process.exit(1);
}
console.log('All files within the line limit.');

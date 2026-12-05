#!/usr/bin/env node
import { copyFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root: string = dirname(fileURLToPath(import.meta.url));
const source: string = join(root, 'entry.jpg');
const outDir: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(root, 'out'));

if (!existsSync(source)) {
  console.error(`missing poster image: ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target: string = join(outDir, 'entry.png');
copyFileSync(source, target);

const bytes: number = statSync(target).size;
if (bytes === 0) {
  console.error('copied image is empty');
  process.exit(2);
}

// Print the digest of the published file so repeat runs can be compared directly.
const digest: string = createHash('sha256').update(readFileSync(target)).digest('hex');
console.log(`wrote ${target} (${bytes} bytes, sha256 ${digest.slice(0, 16)}…)`);

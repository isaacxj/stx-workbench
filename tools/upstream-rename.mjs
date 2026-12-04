#!/usr/bin/env node
// After merging Maestro's upstream work (git fetch upstream && git merge upstream/main), give what came in STX Workbench's names.
// Usage: node tools/upstream-rename.mjs            every text file in the repo
//        node tools/upstream-rename.mjs <file>...  only these files
// CHANGELOG.md, LICENSE, ui/vendor/ and build output are left alone: the changelog keeps Maestro's history under its own name.
// So is any line that mentions the fork or upstream, where Maestro's name is meant.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const skip = new Set(['CHANGELOG.md', 'LICENSE', 'tools/upstream-rename.mjs']);
const skipDirs = ['.git', 'ui/vendor', 'src-tauri/target', 'node_modules'];
const pairs = [
  ['Nils-Kelley/maestro', 'isaacxj/stx-workbench'],
  ['app.maestro.deck', 'dev.statixx.workbench'],
  ['MAESTRO_', 'STX_WORKBENCH_'],
  ['MAESTRO', 'STX WORKBENCH'],
  ['Maestro', 'STX Workbench'],
  ['maestro', 'stx-workbench'],
];

const norm = (p) => relative(root, p).split(sep).join('/');
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  if (skipDirs.some((d) => norm(p) === d)) return [];
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const files = process.argv.length > 2 ? process.argv.slice(2).map((f) => resolve(f)) : walk(root);
let changed = 0;
for (const f of files) {
  if (skip.has(norm(f))) continue;
  const raw = readFileSync(f);
  if (raw.includes(0)) continue; // binary
  const text = raw.toString('utf8');
  // a line about the fork itself keeps Maestro's name and address
  const out = text.split('\n').map((line) => {
    if (/\bfork|upstream/i.test(line)) return line;
    const l = pairs.reduce((t, [a, b]) => t.split(a).join(b), line);
    return l.split('a STX Workbench').join('an STX Workbench').split('A STX Workbench').join('An STX Workbench');
  }).join('\n');
  if (out !== text) { writeFileSync(f, out); changed++; console.log(norm(f)); }
}
console.log(`${changed} file${changed === 1 ? '' : 's'} renamed`);

#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(rootDir, 'node_modules', 'three', 'examples', 'jsm', 'libs', 'basis');
const destDir = path.join(rootDir, 'public', 'basis');

if (!fs.existsSync(srcDir)) {
  console.warn(`Basis transcoder source directory not found: ${srcDir}`);
  process.exit(0);
}

fs.mkdirSync(destDir, { recursive: true });

for (const file of ['basis_transcoder.js', 'basis_transcoder.wasm']) {
  const srcFile = path.join(srcDir, file);
  if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, path.join(destDir, file));
  }
}

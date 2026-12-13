#!/usr/bin/env node
// Reusable zero-server, zero-CORS standalone single-file HTML bundler.
// Bundles ES module entry + Three.js into an inline minified IIFE <script> + inline <style>.
// Usage:
//   node build-standalone.mjs --project <dir> [--entry src/main.js] [--html index.html] [--css src/style.css] [--out diorama.html]

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--') && i + 1 < argv.length) {
      args[argv[i].slice(2)] = argv[++i];
    }
  }
  return args;
}

const args = parseArgs(process.argv);
const rootDir = path.resolve(args.project || process.cwd());
const entryFile = args.entry || 'src/main.js';
const htmlFile = args.html || 'index.html';
const cssFile = args.css || 'src/style.css';
const outFile = path.resolve(rootDir, args.out || 'standalone-diorama.html');

const distDir = path.join(rootDir, 'dist');
const tmpBundle = path.join(distDir, 'standalone.iife.js');
fs.mkdirSync(distDir, { recursive: true });

const rolldownBin = path.join(
  rootDir,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'rolldown.cmd' : 'rolldown'
);

if (!fs.existsSync(rolldownBin)) {
  console.error(`Error: rolldown not found at ${rolldownBin}. Install Vite/rolldown in ${rootDir} first.`);
  process.exit(1);
}

execFileSync(
  process.platform === 'win32' ? 'cmd' : rolldownBin,
  process.platform === 'win32'
    ? ['/c', rolldownBin, entryFile, '--format', 'iife', '--minify', '--file', tmpBundle]
    : [entryFile, '--format', 'iife', '--minify', '--file', tmpBundle],
  { cwd: rootDir, stdio: 'inherit' }
);

const css = fs.readFileSync(path.join(rootDir, cssFile), 'utf8');
const js = fs.readFileSync(tmpBundle, 'utf8').replace(/<\/script>/gi, '<\\/script>');
let html = fs.readFileSync(path.join(rootDir, htmlFile), 'utf8');

html = html.replace(
  /<link\s+rel="stylesheet"\s+href="[^"]+"\s*\/?>/i,
  () => `<style>\n${css}\n</style>`
);

html = html.replace(
  /<script\s+type="module"\s+src="[^"]+"><\/script>/i,
  () => `<script>\n${js}\n</script>`
);

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, html, 'utf8');
const kb = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(`Built standalone single-file HTML: ${outFile} (${kb} KB)`);

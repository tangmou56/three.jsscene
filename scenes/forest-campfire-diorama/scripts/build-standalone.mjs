import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const tmpBundle = path.join(rootDir, 'dist', 'standalone.iife.js');

fs.mkdirSync(path.join(rootDir, 'dist'), { recursive: true });

// Bundle src/main.js + Three.js into a single classic IIFE script (works offline on file:// with zero CORS!)
const rolldownBin = path.join(rootDir, 'node_modules', '.bin', process.platform === 'win32' ? 'rolldown.cmd' : 'rolldown');
execFileSync(
  process.platform === 'win32' ? 'cmd' : rolldownBin,
  process.platform === 'win32'
    ? ['/c', rolldownBin, 'src/main.js', '--format', 'iife', '--minify', '--file', tmpBundle]
    : ['src/main.js', '--format', 'iife', '--minify', '--file', tmpBundle],
  { cwd: rootDir, stdio: 'inherit' }
);

const css = fs.readFileSync(path.join(rootDir, 'src', 'style.css'), 'utf8');
const js = fs
  .readFileSync(tmpBundle, 'utf8')
  .replace(/<\/script>/gi, '<\\/script>');
let html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

html = html.replace(
  /<link\s+rel="stylesheet"\s+href="\/src\/style\.css"\s*\/?>/i,
  () => `<style>\n${css}\n</style>`
);

html = html.replace(
  /<script\s+type="module"\s+src="\/src\/main\.js"><\/script>/i,
  () => `<script>\n${js}\n</script>`
);

const outFile = path.join(rootDir, 'forest-campfire-diorama.html');
fs.writeFileSync(outFile, html, 'utf8');
const kb = (fs.statSync(outFile).size / 1024).toFixed(1);
console.log(`Built standalone single-file HTML: ${outFile} (${kb} KB)`);

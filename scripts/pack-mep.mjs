import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
const version = String(manifest.version || '0.0.0');
const outDir = path.join(root, 'dist');
const outFile = path.join(outDir, `chat-agent-${version}.mep`);

fs.mkdirSync(outDir, { recursive: true });
if (fs.existsSync(outFile)) fs.unlinkSync(outFile);

const staging = path.join(outDir, '_staging');
fs.rmSync(staging, { recursive: true, force: true });
fs.mkdirSync(staging, { recursive: true });

function copy(src, dest) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const name of fs.readdirSync(src)) {
      if (name === 'dist' || name === 'node_modules' || name === '.git') continue;
      copy(path.join(src, name), path.join(dest, name));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

for (const name of ['plugin.json', 'ui']) {
  copy(path.join(root, name), path.join(staging, name));
}

const zipPath = outFile.replace(/\.mep$/i, '.zip');
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

const ps = `
$ErrorActionPreference = 'Stop'
Compress-Archive -Path '${staging.replace(/'/g, "''")}\\*' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force
`;
const r = spawnSync('powershell.exe', ['-NoProfile', '-Command', ps], { encoding: 'utf8' });
if (r.status !== 0) {
  console.error(r.stdout || '');
  console.error(r.stderr || '');
  process.exit(r.status || 1);
}
fs.renameSync(zipPath, outFile);
fs.rmSync(staging, { recursive: true, force: true });
console.log('packed', outFile);

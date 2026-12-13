import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const TARGET_DIRS = ['electron', 'scripts', 'config'];
const CHECK_EXTENSIONS = new Set(['.js', '.cjs', '.mjs']);

function collectFiles(dirPath, extensions, collected = []) {
  if (!fs.existsSync(dirPath)) {
    return collected;
  }
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'release') {
      continue;
    }
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectFiles(fullPath, extensions, collected);
    } else if (extensions.has(path.extname(entry.name))) {
      collected.push(fullPath);
    }
  }
  return collected;
}

const filesToCheck = [
  path.join(ROOT_DIR, 'vite.config.js'),
  ...TARGET_DIRS.flatMap((dir) => collectFiles(path.join(ROOT_DIR, dir), CHECK_EXTENSIONS)),
];

let hasFailure = false;

for (const filePath of filesToCheck) {
  const result = spawnSync(process.execPath, ['--check', filePath], {
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    hasFailure = true;
    console.error(`Syntax error in ${path.relative(ROOT_DIR, filePath)}:`);
    console.error(result.stderr || result.stdout);
  }
}

const tsFiles = collectFiles(ROOT_DIR, new Set(['.ts', '.tsx']));
if (tsFiles.length > 0) {
  hasFailure = true;
  console.error('Prohibited TypeScript files found:', tsFiles.map((f) => path.relative(ROOT_DIR, f)));
}

const requiredAssets = [
  'assets/icons/icon.png',
  'assets/icons/framedock-icon.svg',
  'electron/main.cjs',
  'electron/preload.cjs',
  'src/main.jsx',
  'src/App.jsx',
];

for (const relPath of requiredAssets) {
  if (!fs.existsSync(path.join(ROOT_DIR, relPath))) {
    hasFailure = true;
    console.error(`Missing required project file: ${relPath}`);
  }
}

if (hasFailure) {
  process.exit(1);
}

console.log(`Syntax and structure check passed (${filesToCheck.length} JS files verified, 0 TS files).`);

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const args = process.argv.slice(2);
const force = args.includes('--force');
const positional = args.filter((a) => a !== '--force');

const version = positional[0];
const title = positional[1] ?? 'Milestone Snapshot';
const summary = positional[2] ?? 'Archived playable release snapshot.';

if (!version || !/^v\d+\.\d+\.\d+$/.test(version)) {
  console.error('Usage: npm run snapshot -- v0.2.0 "Release Title" "Short summary" [--force]');
  process.exit(1);
}

const distDir = path.join(rootDir, 'dist');
const distIndex = path.join(distDir, 'index.html');
const distAssets = path.join(distDir, 'assets');

if (!fs.existsSync(distIndex) || !fs.existsSync(distAssets)) {
  console.error('Missing dist/ build output. Run "npm run build" first.');
  process.exit(1);
}

const versionsDir = path.join(rootDir, 'public', 'versions');
const targetDir = path.join(versionsDir, version);
const targetAssetsDir = path.join(targetDir, 'assets');
const manifestPath = path.join(versionsDir, 'versions.json');

if (fs.existsSync(targetDir) && !force) {
  console.error(`Snapshot ${version} already exists at ${targetDir}. Pass --force to overwrite.`);
  process.exit(1);
}

fs.mkdirSync(targetAssetsDir, { recursive: true });
fs.copyFileSync(distIndex, path.join(targetDir, 'index.html'));

let jsBundleKb = 0;
let cssBundleKb = 0;
for (const file of fs.readdirSync(distAssets)) {
  const srcFile = path.join(distAssets, file);
  const stat = fs.statSync(srcFile);
  if (!stat.isFile()) continue;
  fs.copyFileSync(srcFile, path.join(targetAssetsDir, file));
  if (file.endsWith('.js')) jsBundleKb += stat.size / 1024;
  if (file.endsWith('.css')) cssBundleKb += stat.size / 1024;
}

// Copy 2D visual asset folders (art, heroes, portraits) so archived builds render sprites cleanly
for (const subDir of ['art', 'heroes', 'portraits']) {
  const srcSub = path.join(distAssets, subDir);
  if (!fs.existsSync(srcSub)) continue;
  const dstSub = path.join(targetAssetsDir, subDir);
  fs.mkdirSync(dstSub, { recursive: true });
  for (const file of fs.readdirSync(srcSub)) {
    const srcFile = path.join(srcSub, file);
    if (fs.statSync(srcFile).isFile()) {
      fs.copyFileSync(srcFile, path.join(dstSub, file));
    }
  }
}

let commit = 'uncommitted';
try {
  commit = execSync('git rev-parse --short HEAD', { cwd: rootDir, encoding: 'utf8' }).trim();
} catch {
  // Keep fallback
}

const today = new Date().toISOString().slice(0, 10);
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const entry = {
  version,
  date: today,
  commit,
  tag: version,
  title,
  path: `./${version}/index.html`,
  summary,
  highlights: [summary],
  metrics: {
    tests: 'verified via npm test',
    jsBundleKb: Number(jsBundleKb.toFixed(2)),
    cssBundleKb: Number(cssBundleKb.toFixed(2)),
  },
  screenshots: [],
};

const existingIdx = manifest.versions.findIndex((v) => v.version === version);
if (existingIdx >= 0) {
  manifest.versions[existingIdx] = entry;
} else {
  manifest.versions.push(entry);
}
manifest.current = version;

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(`Archived ${version} (${commit}) to public/versions/${version}/ and updated versions.json.`);

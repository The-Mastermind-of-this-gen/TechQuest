// Compiles Tailwind CSS and copies the site into /public (Vercel's output directory).
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'public');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

execSync(
  'npx tailwindcss -c tailwind.config.js -i src/styles.css -o public/styles.css --minify',
  { cwd: root, stdio: 'inherit' }
);
fs.copyFileSync(path.join(root, 'src/index.html'), path.join(out, 'index.html'));

const assets = path.join(root, 'src/assets');
if (fs.existsSync(assets)) fs.cpSync(assets, path.join(out, 'assets'), { recursive: true });

console.log('Build complete -> public/');

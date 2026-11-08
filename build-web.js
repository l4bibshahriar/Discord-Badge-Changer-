// Build the browser-hosted version for Vercel without invoking electron-builder.
// The Electron desktop build remains available through the existing "build" script.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const output = path.join(root, 'dist');
const publicFiles = ['index.html', 'style.css', 'script.js', 'images'];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const item of publicFiles) {
  const source = path.join(root, item);
  if (!fs.existsSync(source)) {
    throw new Error(`Required web asset is missing: ${item}`);
  }
  fs.cpSync(source, path.join(output, item), { recursive: true });
}

console.log(`Web build completed: ${output}`);

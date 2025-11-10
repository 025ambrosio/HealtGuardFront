import { copyFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const publicDir = join(rootDir, 'public');
const distDir = join(rootDir, 'dist', 'public');

const filesToCopy = [
  'manifest.json',
  'sw.js',
  'favicon.png'
];

console.log('Copying PWA files to dist/public...');

filesToCopy.forEach(file => {
  const src = join(publicDir, file);
  const dest = join(distDir, file);
  
  try {
    copyFileSync(src, dest);
    console.log(`✓ Copied ${file}`);
  } catch (error) {
    console.error(`✗ Failed to copy ${file}:`, error.message);
  }
});

console.log('PWA files copied successfully!');

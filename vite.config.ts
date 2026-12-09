import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

const rootDir = import.meta.dirname;

export default defineConfig({
  base: './',
  plugins: [{
    name: 'copy-speakclear-static-assets',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(rootDir, 'dist');
      for (const file of ['manifest.json', 'sw.js', 'README.md']) {
        const src = path.resolve(rootDir, file);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.resolve(distDir, file));
      }
      for (const dir of ['icons']) {
        const srcDir = path.resolve(rootDir, dir);
        if (fs.existsSync(srcDir)) fs.cpSync(srcDir, path.resolve(distDir, dir), { recursive: true, force: true });
      }
    }
  }],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {}
  }
});

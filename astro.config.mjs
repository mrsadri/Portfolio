// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mrsadri.github.io',
  base: '/Portfolio',
  // Keep the old URLs: resume.html stays resume.html, de/index.astro becomes /de/
  build: { format: 'preserve', assets: 'assets' },
  trailingSlash: 'ignore',
  // SQL blocks in case studies rely on preserved whitespace
  compressHTML: false,
});

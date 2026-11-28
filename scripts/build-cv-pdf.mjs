// Prints dist/cv.html → Masih-Sadri-Resume.pdf and dist/de/cv.html → Masih-Sadri-Lebenslauf.pdf
// with headless Chrome.
// Runs after `astro build` (locally and in GitHub Actions). Fails the build if
// the PDF can't be made, so a stale or broken CV is never deployed.
import { createServer } from 'node:http';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import puppeteer from 'puppeteer-core';

const DIST = join(process.cwd(), 'dist');
const BASE = '/Portfolio';
const JOBS = [
  ['cv.html', 'Masih-Sadri-Resume.pdf'],
  ['de/cv.html', 'Masih-Sadri-Lebenslauf.pdf'],
];
const MAX_PAGES = 2;

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const executablePath = chromeCandidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error('[cv] No Chrome found. Set CHROME_PATH.');
  process.exit(1);
}

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };

// Tiny static server for dist/ under /Portfolio, so absolute asset URLs resolve.
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (!path.startsWith(BASE)) { res.writeHead(404).end(); return; }
    let file = normalize(join(DIST, path.slice(BASE.length)));
    if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();

const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage();
  for (const [src, name] of JOBS) {
    const out = join(DIST, name);
    await page.goto(`http://127.0.0.1:${port}${BASE}/${src}`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
    await writeFile(out, pdf);
    const pages = (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`[cv] Wrote ${out} (${Math.round(pdf.length / 1024)} KB, ${pages} pages)`);
    if (pages > MAX_PAGES) {
      console.error(`[cv] ${name} has ${pages} pages; keep it to ${MAX_PAGES}. Shorten src/data/resume.ts or tighten CvDocument.astro.`);
      process.exitCode = 1;
    }
  }
} finally {
  await browser.close();
  server.close();
}

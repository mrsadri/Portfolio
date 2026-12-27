// Encrypts a case study that is under NDA, so the public repository and the site hold only ciphertext.
//
//   read -s STATICRYPT_PASSWORD && export STATICRYPT_PASSWORD && npm run lock:case
//
// Reads the readable page body from outside the repository (default:
// ../portfolio-private/retention-analysis/content.html, or pass another path) and writes
// src/data/locked/retention-analysis.json, which is safe to commit.
// AES-256-GCM, key from PBKDF2-SHA-256. The page decrypts it in the browser.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { webcrypto as crypto } from 'node:crypto';

const ITERATIONS = 600_000;
const MIN_LENGTH = 10;
const root = process.cwd();
const source = resolve(root, process.argv[2] ?? '../portfolio-private/retention-analysis/content.html');
const target = resolve(root, 'src/data/locked/retention-analysis.json');

const fail = (message) => { console.error(`[lock] ${message}`); process.exit(1); };

const password = process.env.STATICRYPT_PASSWORD;
if (!password) fail('Set STATICRYPT_PASSWORD first.');
// The password is a light barrier: Masih gives it to anyone who asks. This only stops typos and very short ones.
if (password.length < MIN_LENGTH) fail(`The password needs at least ${MIN_LENGTH} characters.`);
const inside = relative(root, source);
if (!inside.startsWith('..') && !isAbsolute(inside)) fail('Keep the readable source outside the repository.');

const html = await readFile(source, 'utf8').catch(() => fail(`Cannot read ${source}`));
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS }, base,
  { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
);
const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(html));
const b64 = (bytes) => Buffer.from(bytes).toString('base64');

await mkdir(resolve(target, '..'), { recursive: true });
await writeFile(target, JSON.stringify({ iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) }) + '\n');
console.log(`[lock] Wrote ${relative(root, target)}`);

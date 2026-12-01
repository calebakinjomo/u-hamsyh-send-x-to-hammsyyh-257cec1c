// make.fun entry for "Send X to @hammsyyh_" (Node 22, standard library only).
// It copies POST.json from the repository root to /output/POST.json, where the
// gate reads it. That is all the program has to do: the entry is the X post
// itself (native video + text naming @hammsyyh_ and the play code), and the
// house reads the post's view count from X directly. Nothing this program
// writes about the post is scored.
//
// The POST.json shipped here holds the starter placeholder address, so the
// gate refuses it as it stands. Replace it with the real post's address
// before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');
const dest = join(OUTPUT_DIR, 'POST.json');

// Validate the shape before copying: POST.json must be a JSON object with a
// `url` string, otherwise the gate would refuse the entry anyway.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(src, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read as JSON from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a "url" string field.');
  process.exit(1);
}
const postUrl = (parsed as { url: string }).url;

const PLACEHOLDER_URL = 'https://x.com/<handle>/status/<id>';

// An X status address: https://x.com/<handle>/status/<digits> (also
// twitter.com, mobile.x.com, www.x.com, and /i/web/status/<digits>).
function isXStatusUrl(url: string): boolean {
  return /^https:\/\/(?:x\.com|twitter\.com|mobile\.x\.com|www\.x\.com)\/[^/\s]+\/status\/\d+(?:[/?#].*)?$/.test(url)
    || /^https:\/\/(?:x\.com|twitter\.com)\/i\/web\/status\/\d+(?:[/?#].*)?$/.test(url);
}

// Warn (do not fail) while POST.json still holds the starter placeholder:
// the entry is not submittable until the real post URL is filled in.
if (postUrl === PLACEHOLDER_URL) {
  console.warn('WARNING: POST.json still holds the placeholder URL — replace it with the real post URL before submitting.');
} else if (!isXStatusUrl(postUrl)) {
  // Warn (do not fail) when a non-placeholder URL does not look like an X
  // status address, so a mistyped real URL is caught before submitting.
  console.warn(`WARNING: POST.json URL does not look like an X status URL: ${postUrl} — check it before submitting.`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(src, dest);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Round-trip check: what landed in /output must be exactly what was in the repo.
const copied = readFileSync(dest, 'utf8');
if (copied !== readFileSync(src, 'utf8')) {
  console.error('POST.json copy mismatch: /output/POST.json does not match the repo copy.');
  process.exit(1);
}
console.log(`POST.json copied to ${dest}`);

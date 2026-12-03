// Boost X entry program — make.fun bounty boost-x-daily-20261203-0800.
// Node 22, standard library only.
//
// The entry itself is the four quote posts on X (all from @dylanvu18, each
// quoting a different one of make.fun's newest posts, each carrying the
// play code makefun-sandal-patio-otter). This program only validates the
// list of those posts and hands it on: it reads POSTS.json from the
// repository root, checks every address is a well-formed, distinct
// https://x.com/dylanvu18/status/<id> link (1 to 4 of them), copies the
// file unchanged into the output directory, and reads the copy back to
// prove it is byte-for-byte the file that was checked. It prints nothing
// and exits 0 on success; anything wrong fails loudly with exit 1.
//
// Local run, exactly the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The grader provides these two directories; outside the grader, /bot
// and /output are the same paths. Plain paths, never secrets.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One post address: https://x.com/dylanvu18/status/<digits>, with the
// twitter.com form and www./mobile. prefixes also accepted. A query or a
// fragment after the id is read past, as the house reads it.
const POST_ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/dylanvu18\/status\/(\d+)(?:[?#].*)?$/;

function reject(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  reject(`could not be read (${(err as Error).message})`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  reject(`is not valid JSON (${(err as Error).message})`);
}

if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
  reject('must be an object with a "posts" list');
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  reject('"posts" must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  reject(`must name 1 to 4 posts, found ${posts.length}`);
}

// Collect the numeric id of each post: two spellings of the same post
// (x.com vs twitter.com, with or without a query) are the same post.
const ids: string[] = [];
for (let i = 0; i < posts.length; i++) {
  const post = posts[i];
  if (typeof post !== 'string') {
    reject(`posts[${i}] is not a post address: ${String(post)}`);
  }
  const match = POST_ADDRESS.exec(post);
  if (match === null) {
    reject(`posts[${i}] is not a dylanvu18 status link: ${post}`);
  }
  ids.push(match[1]);
}
if (new Set(ids).size !== ids.length) {
  reject('the same post appears more than once in the list');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, 'POSTS.json');
try {
  writeFileSync(outputPath, raw);
} catch (err) {
  reject(`could not be written to ${OUTPUT_DIR} (${(err as Error).message})`);
}

// Prove the output is exactly the file that was validated: a truncated
// or half-written copy must fail here, never pass as a good entry.
const copied = readFileSync(outputPath, 'utf8');
if (copied !== raw) {
  reject('the copied POSTS.json does not match the validated original');
}

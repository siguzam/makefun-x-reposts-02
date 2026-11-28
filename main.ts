// Entry for makefun-x-reposts-02: the posts themselves are the entry, and this
// program only hands their addresses to the gate. POSTS.json at the repository
// root names five quote posts by @S1guzam on X, each quoting a different post
// of @makefunai; the gate reads the posts' reposts, quotes and likes from X.
// Before copying, the list is parsed and sanity-checked (one account's posts,
// between 1 and 15) so a broken list fails loudly here instead of silently
// handing the gate a file it cannot use.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const listing = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
  posts?: unknown;
};
if (!listing || !Array.isArray(listing.posts) || listing.posts.length < 1 || listing.posts.length > 15) {
  console.error('POSTS.json must name between 1 and 15 posts');
  process.exit(1);
}
if (!listing.posts.every((p) => typeof p === 'string' && p.startsWith('https://x.com/S1guzam/status/'))) {
  console.error('POSTS.json must list only @S1guzam post addresses');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`handed in ${listing.posts.length} post(s) from @S1guzam`);

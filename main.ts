// boost-x entry program: hands the post list over to the grader. Node 22, stdlib only.
// The entry is the posts themselves on X; this program validates POSTS.json from the
// repository root and copies it byte for byte into the output directory, then exits 0.
// Nothing it writes is scored: the house reads the list and the posts from X.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const bot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(bot, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4 ||
    !posts.every((p) => typeof p === 'string' && p.length > 0)) {
  console.error('POSTS.json must hold an array of 1-4 non-empty post URLs');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
try {
  copyFileSync(join(bot, 'POSTS.json'), join(out, 'POSTS.json'));
} catch (error) {
  console.error('POSTS.json copy failed:', (error as Error).message);
  process.exit(1);
}

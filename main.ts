// Entry program for the post-x bounty "The agent builds a game from one prompt"
// (Node 22, standard library only). The post itself is the entry: the video was
// made and posted on X by the agent in this session, and POST.json at the repo
// root names that post. All this program does is copy POST.json into the output
// directory, where the gate reads it and checks the post on X. It reads no
// network, no clock, and no file outside the repository, and both grader runs
// write the same bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));

// Read back what was written and confirm it is a JSON object with a url string,
// so a broken POST.json fails the run instead of reaching the gate silently.
const written = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POST.json'), 'utf8')) as { url?: unknown };
if (typeof written.url !== 'string' || written.url.length === 0) {
  console.error('POST.json has no url string');
  process.exit(1);
}

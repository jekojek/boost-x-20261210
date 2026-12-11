// Boost X entry program: hand POSTS.json to the grader unchanged.
// The house scores the X posts themselves; this file only delivers the list.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Fail loudly here rather than handing the grader a broken list:
// POSTS.json must parse and carry a non-empty "posts" array of URLs.
const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json: expected a non-empty \"posts\" array");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`POSTS.json: not an X post URL: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));

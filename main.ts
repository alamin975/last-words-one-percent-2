import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the dying battery's last words.
// Part 1: the confession.
const part1 = `I've been at 1% for twenty minutes. You knew. You always knew.`;

// Part 2: the last request.
const part2 = ` Tell the group chat I tried.`;

const entry = part1 + part2;

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1-200`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);

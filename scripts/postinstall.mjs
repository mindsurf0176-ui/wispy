#!/usr/bin/env node

// Post-install: create ~/.wispy directories and show welcome message
import { mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const WISPY_DIR = join(homedir(), ".wispy");
const dirs = ["memory", "conversations", "hooks"];

for (const dir of dirs) {
  const fullPath = join(WISPY_DIR, dir);
  if (!existsSync(fullPath)) {
    mkdirSync(fullPath, { recursive: true });
  }
}

console.log(`
🌿 Wispy installed!

Quick start:
  export GOOGLE_AI_KEY=your-key   # or any supported provider
  wispy                           # start chatting

Run wispy --help for all options.
`);

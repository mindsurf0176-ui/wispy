#!/usr/bin/env node

// Wispy CLI entry point — delegates to the main REPL
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mainScript = path.join(__dirname, "..", "lib", "wispy-repl.mjs");

// Dynamic import of the main module
await import(mainScript);

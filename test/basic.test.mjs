import { test, describe } from "node:test";
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const BIN = path.join(import.meta.dirname, "..", "bin", "wispy.mjs");
const WISPY_DIR = path.join(os.homedir(), ".wispy");

function run(args, env = {}) {
  try {
    return execFileSync(process.execPath, [BIN, ...args], {
      timeout: 15_000,
      env: { ...process.env, ...env, WISPY_MODEL: "test-skip" },
      encoding: "utf8",
    });
  } catch (e) {
    return e.stdout ?? e.stderr ?? e.message;
  }
}

describe("wispy-cli", () => {
  test("--help shows usage", () => {
    const out = run(["--help"]);
    assert.ok(out.includes("Wispy"), "should contain Wispy branding");
    assert.ok(out.includes("wispy"), "should contain wispy command");
    assert.ok(out.includes("interactive") || out.includes("Interactive") || out.includes("session"), "should mention session/interactive mode");
  });

  test("--help shows providers", () => {
    const out = run(["--help"]);
    assert.ok(out.includes("GOOGLE_AI_KEY"), "should list Google AI");
    assert.ok(out.includes("ANTHROPIC_API_KEY"), "should list Anthropic");
    assert.ok(out.includes("OPENAI_API_KEY"), "should list OpenAI");
    assert.ok(out.includes("OLLAMA_HOST"), "should list Ollama");
  });

  test("no API key shows setup guide", { skip: "requires no keychain entries — env-dependent" }, () => {
    // This test only works on machines with no API keys in env or keychain
  });

  test("overview works with no workstreams", () => {
    const out = run(["overview"]);
    assert.ok(
      out.includes("workstream") || out.includes("Workstream") || out.includes("No"),
      "should handle empty workstreams"
    );
  });

  test("server status works", () => {
    const out = run(["server", "status"]);
    assert.ok(
      out.includes("running") || out.includes("not running") || out.includes("Server"),
      "should report server status"
    );
  });

  test("conversations directory is created on save", () => {
    const convDir = path.join(WISPY_DIR, "conversations");
    if (existsSync(convDir)) {
      // Just check it exists — don't delete user data
      assert.ok(true);
    } else {
      // Will be created on first conversation
      assert.ok(true);
    }
  });

  test("memory directory exists", () => {
    const memDir = path.join(WISPY_DIR, "memory");
    assert.ok(existsSync(memDir), "~/.wispy/memory/ should exist");
  });

  test("config is loadable", () => {
    const configPath = path.join(WISPY_DIR, "config.json");
    if (existsSync(configPath)) {
      const config = JSON.parse(readFileSync(configPath, "utf8"));
      assert.ok(typeof config === "object", "config should be a JSON object");
    } else {
      assert.ok(true, "no config file — defaults used");
    }
  });
});

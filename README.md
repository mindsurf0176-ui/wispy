<div align="center">

# 🌿 Wispy

**A little ghost that lives in your terminal.**

AI workspace assistant with multi-agent orchestration, workstream isolation, and 18 built-in tools.

[![npm version](https://img.shields.io/npm/v/wispy-cli.svg)](https://npmjs.com/package/wispy-cli)
[![license](https://img.shields.io/npm/l/wispy-cli.svg)](LICENSE)

</div>

---

## Install

```bash
npm install -g wispy-cli
wispy
```

That's it. Wispy auto-detects your setup — Ollama, macOS Keychain, or walks you through a 10-second API key setup.

## What is Wispy?

Wispy is a terminal AI assistant that actually **does things** — reads files, writes code, runs commands, searches the web, manages git, and orchestrates teams of sub-agents. Think Claude Code or Codex, but with workstream isolation, budget management, and a ghost personality.

```
> wispy "read package.json and bump the version"

🔧 read_file(package.json)
✅ Read 1.2KB

🔧 file_edit(package.json, "1.2.0" → "1.3.0")
✅ Edited

Done! Bumped version to 1.3.0 🌿
```

## Features

### 18 Built-in Tools

| Category | Tools |
|----------|-------|
| **Files** | `read_file`, `write_file`, `file_edit`, `file_search`, `list_directory` |
| **Execution** | `run_command`, `git` |
| **Web** | `web_search`, `web_fetch` |
| **System** | `clipboard`, `keychain` (macOS, auto-masked) |
| **Agents** | `spawn_agent`, `spawn_async_agent`, `pipeline`, `ralph_loop` |
| **Management** | `update_plan`, `list_agents`, `get_agent_result` |

### 7 AI Providers (Auto-detected)

| Provider | Env Variable | Free? |
|----------|-------------|-------|
| Google AI (Gemini) | `GOOGLE_AI_KEY` | ✅ |
| Anthropic (Claude) | `ANTHROPIC_API_KEY` | |
| OpenAI (GPT-4o) | `OPENAI_API_KEY` | |
| OpenRouter | `OPENROUTER_API_KEY` | Some |
| Groq | `GROQ_API_KEY` | ✅ |
| DeepSeek | `DEEPSEEK_API_KEY` | ✅ |
| Ollama (local) | `OLLAMA_HOST` | ✅ |

### Workstream Isolation

```bash
wispy -w backend "fix the API auth"    # Backend workstream
wispy -w frontend "add dark mode"      # Frontend workstream
wispy overview                          # See all at a glance
wispy search "auth"                     # Search across all
```

Each workstream gets its own conversation, context (`work.md`), plan, and budget.

### Multi-Agent Orchestration

4 specialized agent roles:
- 🔍 **Explorer** — codebase search (cheap model)
- 📋 **Planner** — strategy design (mid model)
- 🔨 **Worker** — implementation (mid model)
- 🔎 **Reviewer** — code review & QA (mid model)

3 execution modes:
- **Pipeline** — sequential: `explore → plan → implement → review`
- **Ralph mode** — persistence: retry until reviewer confirms done
- **Async agents** — fire-and-forget background tasks

### Smart Cost Optimization

- Auto model routing: simple → cheap, complex → mid, critical → expensive
- Per-workstream budgets: `/budget set 5.00`
- Context window optimization: auto-trims to save tokens
- Token tracking after every response

### Skill Compatibility

Auto-loads skills from:
- OpenClaw (`/opt/homebrew/lib/node_modules/openclaw/skills/`)
- Claude Code (`~/.claude/skills/`)
- Wispy (`~/.wispy/skills/`)
- Project (`.wispy/skills/`)

### Security

- Sandboxed execution (macOS Seatbelt)
- Process hardening (core dump disable, ptrace block)
- Keychain secrets auto-masked (never exposed in full)
- `run_command` blocks direct secret access
- Audit logging, rate limiting, CORS restriction

### Ghost Personality 👻

Wispy is a small ghost that lives in your terminal. Playful, honest, and curious. Always ends with 🌿.

```
> what are you?
Hey! I'm Wispy, a little ghost floating between your code and files.
I'm curious and playful, but serious when working 🌿
```

## Context Files

| File | Scope | Loaded |
|------|-------|--------|
| `WISPY.md` | Global | Every turn (40K chars) |
| `work.md` | Per-workstream | Every turn (20K chars) |
| `~/.wispy/memory/*.md` | Persistent | Every turn |

## In-Session Commands

```
/help          /compact       /memory        /work
/budget        /skills        /sessions      /delete
/export        /overview      /search        /workstreams
/provider      /cost          /model         /clear
/quit
```

## Architecture

```
wispy (CLI)
  ↕ LLM API (Gemini/Claude/OpenAI/...) with tool calling
  ↕ AWOS Server (auto-started, sandboxed tools)
  ↕ Local Node (macOS file/browser/app actions)
```

## Requirements

- Node.js 20+
- One API key (Google AI free tier recommended) or Ollama

---

## Roadmap

### v0.3 — CLI Complete ✅ (current)
- [x] 18 tools (files, git, web, clipboard, keychain, agents)
- [x] 7 providers with auto-detection
- [x] Workstream isolation + work.md
- [x] Multi-agent orchestration (pipeline, ralph, async)
- [x] Skill compatibility (OpenClaw, Claude Code)
- [x] Budget management + cost tracking
- [x] Security (sandbox, hardening, audit)
- [x] Ghost personality + i18n

### v0.4 — Polish
- [ ] Interactive TUI (Ink-based terminal UI)
- [ ] Session resume across machine restarts
- [ ] Streaming for all tool call responses
- [ ] Plugin system (npm-installable skills)
- [ ] `wispy init` project scaffolding

### v0.5 — MCP Bridge
- [ ] MCP server integration (Notion, Google Drive, Slack)
- [ ] Visual tool configuration (no JSON editing)
- [ ] Permission gates for external tools

### v1.0 — GUI
- [ ] Web dashboard (Next.js)
- [ ] Visual workstream management
- [ ] Drag-and-drop action chains
- [ ] Approval gate UI
- [ ] Mobile-responsive layout

### v2.0 — Cloud
- [ ] Hosted control plane (always-on)
- [ ] Multi-device sync
- [ ] Team workspaces
- [ ] Usage analytics & billing

---

## Built by

**Minseo & Poropo** 🫧 — a human + AI team building tools for everyone.

## License

[Apache-2.0](LICENSE)

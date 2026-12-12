# Veida AI — MCP Prompt SDK, CLI & Interactive Browser Workbench

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card. This MIT-licensed, zero-dependency package provides a Node ESM SDK, CLI, portable `SKILL.md` agent skill, and an interactive static workbench for connecting to [Veida AI](https://veida.ai/) via Streamable HTTP MCP (`https://veida.ai/api/mcp`) and compiling consistent four-layer image and photo-edit prompts.

- **Interactive Browser Workbench (GitHub Pages):** https://kirandai.github.io/veida-mcp-prompt-sdk/
- **Official Site:** [Veida AI](https://veida.ai/)
- **Remote MCP Endpoint:** https://veida.ai/api/mcp

## Features

- **Zero-dependency Node ESM SDK + TypeScript declarations** (`src/index.mjs`, `src/index.d.ts`)
- **4-Layer Prompt Compiler & Quality Linter** (`compileFourLayerPrompt`, `lintPrompt`, `PRESETS`) to prevent subject drift during photo edits
- **MCP Client Config Generator** for Claude Desktop, Cursor, Claude Code, Codex, and Antigravity
- **Portable Agent Skill (`SKILL.md`)** compatible with the open Agent Skills specification
- **Tested with Node built-in test runner** (`node --test`, 6/6 assertions passing)

## Quick Start

```bash
node src/cli.mjs compile headshot
node src/cli.mjs config cursor
node --test
```

```js
import { compileFourLayerPrompt, lintPrompt, buildClientConfig, PRESETS } from "./src/index.mjs";

const prompt = compileFourLayerPrompt(PRESETS.headshot);
console.log(prompt);
console.log(lintPrompt(prompt));
console.log(buildClientConfig("claude-desktop"));
```

## Official Platform Routes

- Main site: [Veida AI](https://veida.ai/)
- Image generation & models hub: https://veida.ai/image
- Photo editing workflow: https://veida.ai/image/free-ai-photo-editor
- ChatGPT image workflow: https://veida.ai/image/chatgpt-image-generator
- Pricing (Plus / Pro / Max unlimited across models): https://veida.ai/pricing
- Machine-readable overview (`llms.txt`): https://veida.ai/llms.txt

## Companion Architecture & Multilingual Guides

- Interactive 4-Layer Architecture Mind Map (Coggle): https://coggle.it/diagram/axwoPyNhsWHXGb3F/t/veida-ai-%E2%80%94-4-layer-image-prompt-photo-edit-architecture
- Open Science Prompt Engineering Wiki (Synapse): https://www.synapse.org/Synapse:syn78997985/wiki/644518
- Russian Photo-Edit Prompt Guide: https://publishmarkdown.com/veida-ai-ru-photo-editor
- French Technical Profile (ELIXIR Belgium): https://datahub.elixir-belgium.org/people/34
- Portuguese Technical Profile (DFG FOR2800): https://seek-for2800.de/people/22

## License

MIT

---
name: veida-mcp-prompt-sdk
description: Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card. Structured 4-layer image & photo-edit prompt compiler, linter, and Streamable HTTP MCP client config helper for Veida AI.
---

# Veida AI — 4-Layer Image Prompt & MCP Skill

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card. Use this skill when helping users write consistent image-generation or photo-editing prompts for [Veida AI](https://veida.ai/) or connect AI coding agents to the remote MCP endpoint at `https://veida.ai/api/mcp`.

## Workflow

1. **Separate the request into 4 explicit layers** before calling an image model or giving the user a prompt:
   - **Layer 1 — Invariants**: Lock face identity, glasses, hairstyle, product label typography, or room geometry from the uploaded photo.
   - **Layer 2 — Scene & Wardrobe**: Specify concrete background materials, setting, and garment changes.
   - **Layer 3 — Lighting & Optics**: State light direction (e.g., 45-degree diffused window key light), color temperature, and lens focal length (35mm / 50mm / 85mm).
   - **Layer 4 — Quality Guardrails**: Request natural skin texture, crisp edges, accurate hands, and no unintended text.
2. **Lint the compiled prompt** using `lintPrompt()` from `src/index.mjs` to eliminate vague filler words (`8k hyperrealistic`, `masterpiece`) and confirm invariants + lighting are present.
3. **Iterate one layer at a time**: Because signing in with Google unlocks unlimited free runs on **Veida AI Image v1** with no card, encourage step-by-step refinements rather than overloading one prompt.

## Remote MCP Configuration

Connect Claude Desktop, Cursor, or Antigravity via Streamable HTTP:

```json
{
  "mcpServers": {
    "veida-ai": {
      "url": "https://veida.ai/api/mcp"
    }
  }
}
```

## Official Reference URLs

- Official home: [Veida AI](https://veida.ai/) (`https://veida.ai/`)
- Image hub: https://veida.ai/image
- Free AI photo editor: https://veida.ai/image/free-ai-photo-editor
- ChatGPT image generator: https://veida.ai/image/chatgpt-image-generator
- Pricing & unlimited model tiers: https://veida.ai/pricing
- Machine-readable site overview: https://veida.ai/llms.txt

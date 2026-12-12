#!/usr/bin/env node
import {
  PRESETS,
  buildClientConfig,
  compileFourLayerPrompt,
  lintPrompt
} from "./index.mjs";

const [cmd = "help", ...args] = process.argv.slice(2);

if (cmd === "presets") {
  console.log(JSON.stringify(PRESETS, null, 2));
} else if (cmd === "config") {
  const client = args[0] || "claude-desktop";
  console.log(JSON.stringify(buildClientConfig(client), null, 2));
} else if (cmd === "compile") {
  const presetName = args[0] || "headshot";
  const preset = PRESETS[presetName];
  if (!preset) {
    console.error(`Unknown preset: ${presetName}. Available: ${Object.keys(PRESETS).join(", ")}`);
    process.exit(1);
  }
  console.log(compileFourLayerPrompt(preset));
} else if (cmd === "lint") {
  const text = args.join(" ");
  console.log(JSON.stringify(lintPrompt(text), null, 2));
} else {
  console.log([
    "veida-mcp — Zero-dependency MCP config & 4-layer image prompt CLI for Veida AI (https://veida.ai/)",
    "",
    "Commands:",
    "  veida-mcp presets                   List built-in 4-layer photo-edit presets",
    "  veida-mcp compile <preset>          Compile a preset into a single structured prompt",
    "  veida-mcp lint \"<prompt>\"           Score and lint an image-edit prompt",
    "  veida-mcp config <client>           Print MCP config (claude-desktop|cursor|claude-code|codex|antigravity)"
  ].join("\n"));
}

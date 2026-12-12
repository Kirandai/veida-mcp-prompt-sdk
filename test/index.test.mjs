import test from "node:test";
import assert from "node:assert/strict";
import {
  PRESETS,
  VEIDA_MCP_URL,
  buildClientConfig,
  buildMcpInitialize,
  buildMcpToolsList,
  compileFourLayerPrompt,
  lintPrompt
} from "../src/index.mjs";

test("compiles all four prompt layers with clean punctuation", () => {
  const out = compileFourLayerPrompt(PRESETS.headshot);
  assert.match(out, /Preserve the exact person/);
  assert.match(out, /85mm portrait focal length/);
  assert.ok(out.endsWith("."));
});

test("throws when all layers are empty", () => {
  assert.throws(() => compileFourLayerPrompt({}), /non-empty/);
});

test("lintPrompt gives 100 to a complete 4-layer prompt", () => {
  const res = lintPrompt(compileFourLayerPrompt(PRESETS.ecommerce));
  assert.equal(res.score, 100);
  assert.equal(res.issues.length, 0);
});

test("lintPrompt flags short prompts and vague buzzwords", () => {
  const res = lintPrompt("make a cool 8k hyperrealistic masterpiece");
  assert.ok(res.score < 70);
  assert.ok(res.issues.some((i) => i.code === "VAGUE_BUZZWORDS"));
  assert.ok(res.issues.some((i) => i.code === "MISSING_INVARIANTS"));
});

test("builds valid MCP JSON-RPC payloads", () => {
  const init = buildMcpInitialize(7);
  assert.equal(init.jsonrpc, "2.0");
  assert.equal(init.id, 7);
  assert.equal(init.method, "initialize");
  const list = buildMcpToolsList(8);
  assert.equal(list.method, "tools/list");
});

test("builds MCP client configs pointing to Veida AI remote endpoint", () => {
  const cursor = buildClientConfig("cursor");
  assert.equal(cursor.mcpServers["veida-ai"].url, VEIDA_MCP_URL);
  const cc = buildClientConfig("claude-code");
  assert.match(cc.command, /https:\/\/veida\.ai\/api\/mcp/);
  const codex = buildClientConfig("codex");
  assert.match(codex.toml, /https:\/\/veida\.ai\/api\/mcp/);
});

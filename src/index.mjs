export const VEIDA_SITE_URL = "https://veida.ai/";
export const VEIDA_MCP_URL = "https://veida.ai/api/mcp";
export const VEIDA_LLMS_URL = "https://veida.ai/llms.txt";

export const PRESETS = {
  headshot: {
    label: "Executive Portrait Edit",
    invariants: "Preserve the exact person, facial structure, glasses, hairstyle, and head angle from the uploaded photo",
    scene: "Replace the background with a calm architectural studio wall in warm limestone tones and a structured navy blazer",
    lighting: "Soft 45-degree diffused window key light with subtle rim separation, 85mm portrait focal length",
    guardrails: "Natural skin texture, crisp collar and hair edges, accurate hands, zero unintended text or artifacts"
  },
  ecommerce: {
    label: "Product Catalog Relight",
    invariants: "Keep the exact bottle geometry, cap finish, proportions, and printed label lettering from the reference photo",
    scene: "Place the item on a matte travertine plinth with soft botanical shadow accents against a clean cream backdrop",
    lighting: "Balanced overhead softbox key light with clean specular highlight along the glass edge, 50mm lens",
    guardrails: "Razor-sharp label typography, realistic contact shadow, no warped text or extra props"
  },
  flash_fix: {
    label: "Harsh Flash Rescue",
    invariants: "Keep every person, outfit, posture, and room layout identical to the original smartphone snapshot",
    scene: "Remove direct camera-flash glare on skin and background walls while keeping the natural dining setting intact",
    lighting: "Warm balanced ambient indoor lighting with smooth shadow recovery and subtle natural film grain",
    guardrails: "True-to-life skin tones, preserved background detail, no waxy smoothing or altered expressions"
  }
};

export function compileFourLayerPrompt({ invariants = "", scene = "", lighting = "", guardrails = "" } = {}) {
  const parts = [invariants, scene, lighting, guardrails]
    .map((s) => String(s || "").trim().replace(/\.+$/, ""))
    .filter(Boolean);
  if (parts.length === 0) {
    throw new Error("At least one prompt layer must be non-empty.");
  }
  return parts.join(". ") + ".";
}

export function lintPrompt(prompt) {
  const text = String(prompt || "").trim();
  const issues = [];
  let score = 100;

  if (text.length < 40) {
    issues.push({ level: "error", code: "TOO_SHORT", message: "Prompt is under 40 characters; add subject invariants and lighting details." });
    score -= 35;
  }
  if (!/(preserve|keep|exact|same|maintain|unchanged|lock)/i.test(text)) {
    issues.push({ level: "warn", code: "MISSING_INVARIANTS", message: "No invariant anchor detected (e.g., preserve exact face, label, or layout)." });
    score -= 20;
  }
  if (!/(light|lighting|softbox|window|daylight|golden hour|shadow|studio|ambient|flash)/i.test(text)) {
    issues.push({ level: "warn", code: "MISSING_LIGHTING", message: "No lighting direction specified; add key light, color temperature, or shadow guidance." });
    score -= 20;
  }
  if (!/(mm|lens|focus|texture|natural|crisp|sharp|no text|zero|clean)/i.test(text)) {
    issues.push({ level: "info", code: "MISSING_GUARDRAILS", message: "Consider adding optical lens or quality guardrails (e.g., 85mm lens, natural skin texture)." });
    score -= 10;
  }
  const buzzwords = text.match(/\b(masterpiece|ultra hd|8k hyperrealistic|trending on artstation|best quality)\b/gi);
  if (buzzwords && buzzwords.length > 0) {
    issues.push({ level: "warn", code: "VAGUE_BUZZWORDS", message: `Replace vague filler (${[...new Set(buzzwords)].join(", ")}) with concrete optical and lighting instructions.` });
    score -= 15;
  }

  return {
    score: Math.max(0, score),
    wordCount: text ? text.split(/\s+/).length : 0,
    issues
  };
}

export function buildMcpInitialize(id = 1) {
  return {
    jsonrpc: "2.0",
    id,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "veida-mcp-prompt-sdk", version: "1.0.0" }
    }
  };
}

export function buildMcpToolsList(id = 2) {
  return {
    jsonrpc: "2.0",
    id,
    method: "tools/list",
    params: {}
  };
}

export function buildClientConfig(client = "claude-desktop") {
  const normalized = String(client).toLowerCase();
  if (normalized === "cursor" || normalized === "claude-desktop" || normalized === "antigravity") {
    return {
      mcpServers: {
        "veida-ai": {
          url: VEIDA_MCP_URL
        }
      }
    };
  }
  if (normalized === "claude-code") {
    return {
      command: `claude mcp add --transport http veida-ai ${VEIDA_MCP_URL}`
    };
  }
  if (normalized === "codex") {
    return {
      toml: `[mcp_servers.veida_ai]\nurl = "${VEIDA_MCP_URL}"\n`
    };
  }
  throw new Error(`Unsupported client "${client}". Use claude-desktop, cursor, claude-code, codex, or antigravity.`);
}

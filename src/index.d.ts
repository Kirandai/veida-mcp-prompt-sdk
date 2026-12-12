export declare const VEIDA_SITE_URL: string;
export declare const VEIDA_MCP_URL: string;
export declare const VEIDA_LLMS_URL: string;

export interface PromptLayers {
  invariants?: string;
  scene?: string;
  lighting?: string;
  guardrails?: string;
}

export interface PresetDefinition extends Required<PromptLayers> {
  label: string;
}

export declare const PRESETS: Record<"headshot" | "ecommerce" | "flash_fix", PresetDefinition>;

export declare function compileFourLayerPrompt(layers?: PromptLayers): string;

export interface LintIssue {
  level: "error" | "warn" | "info";
  code: string;
  message: string;
}

export interface LintResult {
  score: number;
  wordCount: number;
  issues: LintIssue[];
}

export declare function lintPrompt(prompt: string): LintResult;
export declare function buildMcpInitialize(id?: number): Record<string, unknown>;
export declare function buildMcpToolsList(id?: number): Record<string, unknown>;
export declare function buildClientConfig(client?: "claude-desktop" | "cursor" | "claude-code" | "codex" | "antigravity"): Record<string, unknown>;

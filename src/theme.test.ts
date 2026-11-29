import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const theme = readFileSync(resolve(process.cwd(), "src/styles/theme.css"), "utf8");

describe("theme base layer", () => {
  it("styles the document from tokens so consuming apps do not add their own rules", () => {
    const base = theme.slice(theme.indexOf("@layer base"));
    for (const rule of [
      "background: var(--ui-background);",
      "color: var(--ui-foreground);",
      "font-family: var(--ui-font-sans);",
      "-webkit-font-smoothing: antialiased;",
      "flex-direction: column;",
      "min-height: 100%;",
    ])
      expect(base).toContain(rule);
  });
});

/** Every project's hue is a colour of both themes in globals.css (picked at run time by project-hue.ts). */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { projects } from "@/content/projects";

// The tests run from the repository root (and in jsdom, where import.meta.url is not a file URL).
const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

describe("project hues", () => {
  it.each(projects.map((project) => [project.slug, project.hue] as const))(
    "%s has its hue in the light theme and the dark one",
    (_, hue) => {
      const declarations = css.match(new RegExp(`--color-hue-${hue}: #[0-9a-f]{6};`, "g")) ?? [];
      expect(declarations).toHaveLength(2);
      expect(new Set(declarations).size).toBe(2);
    },
  );

  it("are emitted even if no class names them (@theme static)", () => {
    expect(css).toMatch(/@theme static \{[^}]*--color-hue-/);
  });
});

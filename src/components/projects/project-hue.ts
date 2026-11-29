import type { CSSProperties } from "react";

import type { Project } from "@/content/projects";

/**
 * Sets a project's hue (the --color-hue-<name> token of globals.css) as --project, which the
 * `text-project`, `bg-project`, `border-project` utilities and PROJECT_STAGE (ui/classes.ts) read.
 */
export function projectHueStyle(project: Pick<Project, "hue">): CSSProperties {
  return { "--project": `var(--color-hue-${project.hue})` } as CSSProperties;
}

import { defineConfig } from "oxfmt";

import { defaultIgnorePatterns } from "#/ignore-patterns.ts";

// oxlint-disable-next-line import/no-anonymous-default-export
export default defineConfig({
  ignorePatterns: [...defaultIgnorePatterns],
  jsdoc: {
    addDefaultToDescription: false,
    preferCodeFences: true,
    separateReturnsFromParam: true,
    separateTagGroups: true,
  },
  proseWrap: "always",
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: {
    functions: ["twMerge", "twJoin"],
  },
});

import astro from "eslint-plugin-astro";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["dist", ".astro", "node_modules"] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  { files: ["**/*.tsx"], ...reactHooks.configs.flat.recommended },
);

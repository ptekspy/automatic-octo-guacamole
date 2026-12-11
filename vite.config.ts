import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
copyFileSync(
  new URL("./node_modules/@fontsource-variable/manrope/LICENSE", import.meta.url),
  new URL("./public/licenses/manrope.txt", import.meta.url),
);

export default defineConfig({ plugins: [react(), tailwindcss()], base: "./" });

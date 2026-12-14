import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Resolves the "@/…" import alias from tsconfig.json's `paths`.
  resolve: { tsconfigPaths: true },
});

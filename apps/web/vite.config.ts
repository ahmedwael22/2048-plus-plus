import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { offlinePlugin } from "./offlinePlugin.ts";

export default defineConfig({
  // Relative paths, so the build also works in a subfolder or a phone shell.
  base: "./",
  plugins: [react(), offlinePlugin()],
});

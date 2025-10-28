import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import i18next from "i18next";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
  build: { sourcemap: true, outDir: "dist" },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

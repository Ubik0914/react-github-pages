import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Served from https://ubik0914.github.io/react-github-pages/, so every asset
// URL starts with the repository's name.
export default defineConfig({
  base: "/react-github-pages/",
  plugins: [react(), tailwindcss()],
});

import mdx from "@mdx-js/rollup"
import remarkFrontmatter from "remark-frontmatter"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    { ...mdx({ remarkPlugins: [remarkFrontmatter] }), enforce: "pre" },
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})

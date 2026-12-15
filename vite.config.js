import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync } from "node:fs";
import { join } from "node:path";

// Only use files present in public. Match paths case-insensitively on Linux too.
function list(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((f) => {
    const path = join(dir, f.name);
    return f.isDirectory() ? list(path) : [path.replaceAll("\\", "/").slice(7)];
  });
}
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  define: {
    __MEDIA__: JSON.stringify(
      list("public").filter((x) =>
        /\.(mp4|webm|jpg|png|pdf|webp|jpeg)$/i.test(x),
      ),
    ),
  },
});

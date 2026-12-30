import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

// Standard stack: Vite + React + TanStack Start + Tailwind, with Nitro as the
// production server. Output goes to dist/ (Cloudflare Workers by default).
// Set NITRO_PRESET (e.g. `node-server`, `vercel`, `netlify`) to target another host.
const preset = process.env["NITRO_PRESET"] ?? "cloudflare-module";

export default defineConfig({
  server: { port: 8080, host: true },
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({ server: { entry: "server" } }),
    nitro({
      preset,
      output: { dir: "dist", serverDir: "dist/server", publicDir: "dist/client" },
    }),
    viteReact(),
  ],
});

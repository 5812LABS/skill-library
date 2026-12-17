import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@kit": fileURLToPath(new URL("./src/kit", import.meta.url)) },
  },
  // 휴대폰으로 확인할 때만: npm run dev -- --host
  server: { port: 4812 },
  preview: { port: 4812 },
  build: {
    // 3D·GSAP 은 필요할 때만 불러오도록 나눈다(초기 화면 가볍게)
    chunkSizeWarningLimit: 900,
  },
});

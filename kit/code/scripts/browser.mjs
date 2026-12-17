// 시험·캡처가 함께 쓰는 준비: 설치된 Edge/Chrome 을 찾고, BASE_URL 이 없으면 빌드 결과(dist)를 직접 띄운다.
// 브라우저를 내려받지 않는다. 경로를 바꾸려면 BROWSER=<실행 파일 경로>
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export function findBrowser() {
  const candidates = [
    process.env.BROWSER,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  const hit = candidates.find((p) => existsSync(p));
  if (!hit) throw new Error("Edge/Chrome 을 찾지 못했어요. BROWSER 환경 변수로 실행 파일 경로를 주세요.");
  return hit;
}

/** 서버와 브라우저를 연다. 끝나면 close() */
export async function openHarness() {
  let base = process.env.BASE_URL;
  let server;
  if (!base) {
    if (!existsSync(join(root, "dist", "index.html"))) throw new Error("dist 가 없어요. npm run build 를 먼저 실행해 주세요.");
    const { preview } = await import("vite");
    server = await preview({ root, preview: { port: 4813, strictPort: false, host: "127.0.0.1" }, logLevel: "silent" });
    base = server.resolvedUrls.local[0];
  }
  const executablePath = findBrowser();
  // 화면 없는 환경에서도 WebGL 장면이 그려지게 소프트웨어 GL 을 허용한다
  const browser = await chromium.launch({ executablePath, headless: true, args: ["--enable-unsafe-swiftshader"] });
  return {
    base: base.endsWith("/") ? base : base + "/",
    executablePath,
    browser,
    async close() {
      await browser.close();
      if (server) await new Promise((r) => server.httpServer.close(r));
    },
  };
}

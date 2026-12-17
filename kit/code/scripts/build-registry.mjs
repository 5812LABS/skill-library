// src/kit 를 shadcn 레지스트리 형식으로 내보낸다 → public/r/*.json + public/r/registry.json
// 다른 프로젝트에서: npx shadcn@latest add https://<KIT 주소>/r/button.json
// - 파일마다 항목 하나. import 를 읽어 npm 의존성과 다른 KIT 항목 의존성을 자동으로 채운다
// - 설치 위치는 프로젝트의 src/kit/ 그대로(~/src/kit/...): KIT 파일끼리의 상대 경로 import 가 그대로 동작
// 실행: node scripts/build-registry.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, posix, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const kitDir = join(root, "src", "kit");
const outDir = join(root, "public", "r");
const BASE = process.env.REGISTRY_BASE ?? "http://localhost:4812/r";
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const versions = { ...pkg.dependencies, ...pkg.devDependencies };

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(kitDir).map((f) => posix.join(...relative(kitDir, f).split(/[\\/]/)));

// 기초 묶음: 토큰 + 기본 CSS. 모든 항목이 이것에 기댄다
const FOUNDATION = ["tokens/tokens.css", "tokens/tailwind-theme.css", "tokens/tokens.ts", "styles/kit.css"];
const itemOf = (f) => (FOUNDATION.includes(f) ? "kit-foundation" : basename(f, extname(f)));
const typeOf = (f) =>
  f.startsWith("lib/") ? "registry:lib" : f.startsWith("patterns/") ? "registry:block" : f.startsWith("components/") ? "registry:ui" : "registry:component";

const groups = new Map();
for (const f of files) {
  if (f === "index.ts") continue;
  const name = itemOf(f);
  if (!groups.has(name)) groups.set(name, []);
  groups.get(name).push(f);
}

const descriptions = {
  "kit-foundation": "5812 UI KIT 기초: 토큰(CSS 변수·Tailwind v4 테마·TS 상수)과 기본 CSS(변형·유틸리티). 진입 CSS 에 tokens.css → tailwind-theme.css → kit.css 순서로 import 한다.",
};

const items = [];
for (const [name, list] of groups) {
  const deps = new Set();
  const regDeps = new Set(name === "kit-foundation" ? [] : ["kit-foundation"]);
  const entries = list.map((f) => {
    const content = readFileSync(join(kitDir, f), "utf8");
    for (const m of content.matchAll(/from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g)) {
      const spec = m[1] ?? m[2];
      if (spec.startsWith(".")) {
        const target = posix.normalize(posix.join(posix.dirname(f), spec));
        const hit = files.find((x) => x === target || x.replace(/\.(tsx?|css)$/, "") === target);
        if (hit && itemOf(hit) !== name) regDeps.add(itemOf(hit));
      } else {
        const p = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
        if (p !== "react" && p !== "react-dom") deps.add(versions[p] ? `${p}@${versions[p]}` : p);
      }
    }
    return { path: `src/kit/${f}`, type: f.endsWith(".css") || f.endsWith("tokens.ts") ? "registry:file" : typeOf(f), target: `~/src/kit/${f}`, content };
  });
  items.push({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: name === "kit-foundation" ? "registry:style" : typeOf(list[0]),
    title: name,
    description: descriptions[name] ?? `5812 UI KIT · ${list.map((f) => f).join(", ")}`,
    author: "5812 LABS",
    dependencies: [...deps].sort(),
    registryDependencies: [...regDeps].sort().map((d) => `${BASE}/${d}.json`),
    files: entries,
    ...(name === "kit-foundation" && {
      docs: "진입 CSS(예: src/index.css)에 @import \"tailwindcss\"; 다음 줄로 ./kit/tokens/tokens.css, ./kit/tokens/tailwind-theme.css, ./kit/styles/kit.css 를 차례로 import 하세요.",
    }),
  });
}

mkdirSync(outDir, { recursive: true });
for (const it of items) writeFileSync(join(outDir, `${it.name}.json`), JSON.stringify(it, null, 2) + "\n");
const catalog = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "5812-ui-kit",
  homepage: "https://5812labs.com",
  items: items.map(({ files, $schema, ...rest }) => ({ ...rest, files: files.map(({ content, ...f }) => f) })),
};
writeFileSync(join(outDir, "registry.json"), JSON.stringify(catalog, null, 2) + "\n");
console.log(`레지스트리 항목 ${items.length}개 → public/r/ (${items.map((i) => i.name).join(", ")})`);

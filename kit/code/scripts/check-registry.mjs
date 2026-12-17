// public/r/*.json 을 shadcn registry-item 스키마 규칙으로 검사한다(의존성 없이 필요한 규칙만).
// 규칙 출처: https://ui.shadcn.com/schema/registry-item.json (2026-12-16 에 받아 확인)
// 스키마 파일을 직접 쓰려면: SCHEMA=<registry-item.json 경로> node scripts/check-registry.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "r");
let TYPES = ["registry:lib", "registry:block", "registry:component", "registry:ui", "registry:hook", "registry:theme", "registry:page", "registry:file", "registry:style", "registry:base", "registry:font", "registry:item"];
let FILE_TYPES = TYPES.filter((t) => t !== "registry:font");
let PROPS = ["name", "type", "description", "title", "author", "dependencies", "devDependencies", "registryDependencies", "files", "tailwind", "cssVars", "css", "envVars", "meta", "docs", "categories", "extends", "style", "iconLibrary", "baseColor", "theme", "font"];
if (process.env.SCHEMA && existsSync(process.env.SCHEMA)) {
  const s = JSON.parse(readFileSync(process.env.SCHEMA, "utf8"));
  TYPES = s.properties.type.enum;
  FILE_TYPES = s.properties.files.items.properties.type.enum;
  PROPS = Object.keys(s.properties);
  console.log("스키마 파일에서 규칙을 읽었습니다:", process.env.SCHEMA);
}

const names = new Set(readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "registry.json").map((f) => f.replace(/\.json$/, "")));
const problems = [];
for (const n of names) {
  const it = JSON.parse(readFileSync(join(dir, `${n}.json`), "utf8"));
  const p = (m) => problems.push(`${n}: ${m}`);
  if (!it.name || !it.type) p("name/type 필수");
  if (!TYPES.includes(it.type)) p(`type 값이 스키마에 없음: ${it.type}`);
  for (const k of Object.keys(it)) if (k !== "$schema" && !PROPS.includes(k)) p(`스키마에 없는 속성: ${k}`);
  for (const f of it.files ?? []) {
    if (!f.path || !f.type) p("files[].path/type 필수");
    if (!FILE_TYPES.includes(f.type)) p(`files[].type 값이 스키마에 없음: ${f.type}`);
    if ((f.type === "registry:file" || f.type === "registry:page") && !f.target) p(`${f.path}: registry:file 은 target 필수`);
    if (!f.content) p(`${f.path}: content 비어 있음`);
  }
  for (const d of it.registryDependencies ?? []) {
    const dn = d.split("/").pop().replace(/\.json$/, "");
    if (!names.has(dn)) p(`없는 항목에 기댐: ${d}`);
  }
}
const cat = JSON.parse(readFileSync(join(dir, "registry.json"), "utf8"));
if (!cat.name || !cat.homepage) problems.push("registry.json: 루트에는 name/homepage 필수");
if (cat.items.length !== names.size) problems.push(`registry.json: 항목 수 불일치 ${cat.items.length} vs ${names.size}`);

console.log(problems.length ? problems.join("\n") : `레지스트리 검사 통과: 항목 ${names.size}개`);
process.exit(problems.length ? 1 : 0);

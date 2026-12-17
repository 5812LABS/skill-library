#!/usr/bin/env node
// 5812 LABS 디자인 기계 점검. design/WORKFLOW.md 8장에서 쓴다.
// 쓰는 법: node design/tools/slop-check.mjs <폴더 또는 파일>... [--json]
// 소스 글자만 읽는다. 아무것도 내려받거나 실행하거나 고치지 않는다.
// P0·P1이 한 건이라도 있으면 종료 코드 1, 없으면 0.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".mjs", ".html", ".css", ".scss", ".vue", ".svelte", ".astro", ".mdx"]);
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "out", "coverage", ".turbo", ".vercel", "vendor"]);
const CODE = new Set([".ts", ".js", ".mjs"]); // 문구 규칙은 문자열 안에서만 본다

// only: "markup" 은 화면을 그리는 파일에서만, "text" 는 따옴표·태그 사이 글자에서만 본다.
const RULES = [
  { id: "zoom-blocked", sev: "P0", gate: "G5", re: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i, msg: "확대를 막고 있다. viewport에서 user-scalable, maximum-scale 제한을 뺀다." },
  { id: "placeholder-copy", sev: "P0", gate: "G7", re: /lorem ipsum|dolor sit amet|John Doe|Jane Doe|홍길동|Acme (Inc|Corp)|TODO: ?(copy|문구)/i, msg: "자리 채우기용 내용이 남아 있다. 실제 내용으로 바꾸거나 자리 표시라고 밝힌다." },
  { id: "placeholder-image", sev: "P1", gate: "G7", re: /picsum\.photos|placehold\.co|via\.placeholder\.com|placekitten|dummyimage\.com|source\.unsplash\.com/i, msg: "자리 채우기용 이미지 서비스를 쓰고 있다. 실제 이미지나 솔직한 자리 표시로 바꾼다." },
  { id: "emoji-icon", sev: "P1", gate: "S10", only: "text", re: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u, msg: "그림 문자를 쓰고 있다. 아이콘 세트의 아이콘으로 바꾸거나 뺀다." },
  { id: "gradient-text", sev: "P1", gate: "S4", re: /bg-clip-text|background-clip:\s*text/, msg: "글자에 그라데이션을 입혔다. 단색으로 바꾼다." },
  { id: "default-purple-gradient", sev: "P1", gate: "S10", re: /from-(indigo|purple|violet|fuchsia)-\d{2,3}[^"'`]*\bto-(pink|purple|blue|indigo|fuchsia|violet|cyan)-\d{2,3}/, msg: "프레임워크 기본 보라 그라데이션이다. 토큰의 색으로 바꾸거나 뺀다." },
  { id: "oops-error", sev: "P1", gate: "S6", only: "text", re: /Oops|Whoops|Uh[- ]oh|앗[!,]|이런[!,]|어이쿠|문제가 발생했(습니다|어요)\.?["'`<]|오류가 발생했(습니다|어요)\.?["'`<]/, msg: "오류 문구가 무엇이 왜 틀렸고 어떻게 고치는지 말하지 않는다." },
  { id: "hollow-words-ko", sev: "P1", gate: "S6", only: "text", re: /혁신적인|차세대|원활한 경험|한 차원 높은|새로운 경험|게임 ?체인저|단 몇 번의 클릭|놀라운 경험|극대화하세요/, msg: "어느 제품에나 붙는 빈말이다. 이 제품만 할 수 있는 말로 바꾼다." },
  { id: "hollow-words-en", sev: "P1", gate: "S6", only: "text", re: /\b(seamless(ly)?|supercharge|unleash|next-gen(eration)?|game[- ]changer|world-class|elevate your|empower(s|ing)? (you|your|teams)|unlock the (power|potential))\b/i, msg: "어느 제품에나 붙는 빈말이다. 이 제품만 할 수 있는 말로 바꾼다." },
  { id: "focus-removed", sev: "P1", gate: "G4", re: /outline:\s*(none|0)\b(?![^}]*focus-visible)|\boutline-none\b(?![^"'`]*focus-visible)/, msg: "초점 테두리를 없앴다. :focus-visible 테두리를 함께 준다." },
  { id: "transition-all", sev: "P2", gate: "S9", re: /transition:\s*all\b|\btransition-all\b/, msg: "transition: all 대신 움직일 속성(transform, opacity)을 적는다." },
  { id: "vh-100", sev: "P2", gate: "S8", re: /\b100vh\b|\b(min-)?h-screen\b/, msg: "100vh 대신 100dvh(min-h-dvh)를 쓴다." },
  { id: "tiny-text", sev: "P2", gate: "S3", re: /text-\[(?:[0-9]|1[01])px\]|font-size:\s*(?:[0-9]|1[01])px\b/, msg: "글자가 12px보다 작다." },
  { id: "bounce", sev: "P2", gate: "S9", re: /\banimate-bounce\b|cubic-bezier\([^)]*,\s*(1\.[2-9]|[2-9])/, msg: "튀는 움직임이다. ease-out 곡선으로 바꾼다." },
  { id: "pure-black", sev: "P3", gate: "S4", re: /#000(000)?\b(?![0-9a-f])|\b(bg|text)-black\b(?!\/)/i, msg: "순수한 검정이다. 브랜드 색 쪽으로 물든 어두운 값을 쓴다." },
  { id: "tracked-caps", sev: "P3", gate: "S10", re: /uppercase[^"'`]*tracking-(wide|wider|widest)|tracking-(wide|wider|widest)[^"'`]*uppercase/, msg: "넓은 자간의 대문자 꼬리표다. 페이지에 한 곳까지만, 정보가 있을 때만 쓴다." },
];

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const targets = args.filter((a) => !a.startsWith("--"));
if (targets.length === 0) {
  console.error("쓰는 법: node design/tools/slop-check.mjs <폴더 또는 파일>... [--json]");
  process.exit(2);
}

function* walk(p) {
  let st;
  try { st = statSync(p); } catch { console.error(`읽을 수 없음: ${p}`); process.exitCode = 2; return; }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) if (!SKIP.has(name)) yield* walk(join(p, name));
  } else if (EXT.has(extname(p)) && !/\.min\.|\.d\.ts$/.test(p)) yield p;
}

// 문구 규칙이 코드의 식별자나 주석에 걸리지 않게, 따옴표 안이나 태그 사이 글자만 남긴다.
function textOnly(line, ext) {
  const parts = [...line.matchAll(/(["'`])((?:\\.|(?!\1).)*)\1/g)].map((m) => m[2]);
  if (!CODE.has(ext)) parts.push(...[...line.matchAll(/>([^<>{}]+)</g)].map((m) => m[1]));
  if (ext === ".html" || ext === ".mdx") parts.push(line.replace(/<[^>]*>/g, " "));
  return parts.join(" ");
}

const findings = [];
let fileCount = 0;
for (const t of targets) {
  for (const file of walk(t)) {
    fileCount++;
    const ext = extname(file);
    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((line, i) => {
      if (line.includes("slop-check-ignore")) return; // 이유를 같은 줄에 적고 건너뛴다
      const trimmed = line.trim();
      const isComment = /^(\/\/|\/\*|\*|<!--|\{\/\*)/.test(trimmed);
      for (const r of RULES) {
        const hay = r.only === "text" ? (isComment ? "" : textOnly(line, ext)) : (isComment ? "" : line);
        const m = hay.match(r.re);
        if (m) findings.push({ sev: r.sev, rule: r.id, gate: r.gate, file: relative(process.cwd(), file).replace(/\\/g, "/"), line: i + 1, match: m[0].slice(0, 60), msg: r.msg });
      }
    });
  }
}

const order = { P0: 0, P1: 1, P2: 2, P3: 3 };
findings.sort((a, b) => order[a.sev] - order[b.sev] || a.file.localeCompare(b.file) || a.line - b.line);
const counts = { P0: 0, P1: 0, P2: 0, P3: 0 };
for (const f of findings) counts[f.sev]++;
const pass = counts.P0 + counts.P1 === 0;

if (asJson) {
  console.log(JSON.stringify({ pass, files: fileCount, counts, findings }, null, 2));
} else {
  for (const f of findings) console.log(`${f.sev} [${f.gate}] ${f.file}:${f.line}  ${f.rule}  "${f.match}"\n     ${f.msg}`);
  console.log(`\n파일 ${fileCount}개 점검. P0 ${counts.P0} / P1 ${counts.P1} / P2 ${counts.P2} / P3 ${counts.P3}. ${pass ? "기계 점검 통과(G9)" : "기계 점검 불합격(G9): P0·P1을 먼저 고친다"}`);
  console.log("이 점검은 글자로 찾을 수 있는 것만 본다. 통과해도 7장의 채점은 따로 해야 한다.");
}
if (process.exitCode !== 2) process.exit(pass ? 0 : 1);

// 의미 토큰 대비 검사(WCAG 2.x 상대 휘도 공식). 실행: node tokens/check-contrast.mjs
// 기준: 글자 4.5:1(1.4.3), 컴포넌트 경계·초점 고리 3:1(1.4.11). 하나라도 미달이면 종료 코드 1.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "dist", "tokens.resolved.json"), "utf8"));

const hex = (h) => {
  const s = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
};
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => {
  const [r, g, b] = hex(h).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// [앞, 뒤, 최소 대비, 설명]
const TEXT = 4.5, UI = 3;
const pairs = [
  ["fg", "canvas", TEXT, "본문/페이지 바탕"],
  ["fg", "surface", TEXT, "본문/카드"],
  ["fg", "surface-sunken", TEXT, "본문/움푹한 면"],
  ["fg", "surface-raised", TEXT, "본문/떠 있는 층"],
  ["fg-heading", "canvas", TEXT, "제목/페이지 바탕"],
  ["fg-muted", "surface", TEXT, "보조 글자/카드"],
  ["fg-muted", "canvas", TEXT, "보조 글자/페이지 바탕"],
  ["fg-subtle", "surface", TEXT, "힌트 글자/카드"],
  ["fg-subtle", "canvas", TEXT, "힌트 글자/페이지 바탕"],
  ["fg-inverse", "surface-inverse", TEXT, "반전 글자(토스트·툴팁)"],
  ["primary-fg", "primary", TEXT, "주요 버튼 글자"],
  ["primary-fg", "primary-hover", TEXT, "주요 버튼 글자(호버)"],
  ["primary-fg", "primary-pressed", TEXT, "주요 버튼 글자(누름)"],
  ["primary-soft-fg", "primary-soft", TEXT, "옅은 강조 글자"],
  ["accent-fg", "accent", TEXT, "라벤더 강조 글자"],
  ["link", "surface", TEXT, "링크/카드"],
  ["link", "canvas", TEXT, "링크/페이지 바탕"],
  ["success-fg", "success", TEXT, "성공 채움 글자"],
  ["warning-fg", "warning", TEXT, "경고 채움 글자"],
  ["danger-fg", "danger", TEXT, "위험 채움 글자"],
  ["info-fg", "info", TEXT, "정보 채움 글자"],
  ["success-text", "surface", TEXT, "성공 글자/카드"],
  ["success-text", "success-soft", TEXT, "성공 글자/옅은 바탕"],
  ["warning-text", "surface", TEXT, "경고 글자/카드"],
  ["warning-text", "warning-soft", TEXT, "경고 글자/옅은 바탕"],
  ["danger-text", "surface", TEXT, "위험 글자/카드"],
  ["danger-text", "danger-soft", TEXT, "위험 글자/옅은 바탕"],
  ["info-text", "info-soft", TEXT, "정보 글자/옅은 바탕"],
  ["border-control", "surface", UI, "입력칸 테두리/카드"],
  ["border-control", "canvas", UI, "입력칸 테두리/페이지 바탕"],
  ["border-control", "surface-sunken", UI, "입력칸 테두리/움푹한 면"],
  ["ring", "surface", UI, "초점 고리/카드"],
  ["ring", "canvas", UI, "초점 고리/페이지 바탕"],
  ["primary", "surface", UI, "주요 버튼 면/카드"],
  ["primary", "canvas", UI, "주요 버튼 면/페이지 바탕"],
  ["danger", "surface", UI, "위험 표시/카드"],
];

let fail = 0;
const rows = [];
for (const theme of ["light", "dark"]) {
  const t = data.semantic[theme];
  for (const [fg, bg, min, label] of pairs) {
    const a = t[`color.${fg}`], b = t[`color.${bg}`];
    if (!/^#/.test(a) || !/^#/.test(b)) { rows.push([theme, fg, bg, "—", min, "건너뜀(반투명)", label]); continue; }
    const r = ratio(a, b);
    const ok = r >= min;
    if (!ok) fail++;
    rows.push([theme, fg, bg, r.toFixed(2), min, ok ? "통과" : "미달", label]);
  }
}

const md = [
  "# 토큰 대비 검사 결과",
  "",
  `생성: tokens/check-contrast.mjs · 기준: 글자 ${TEXT}:1, 컴포넌트 경계·초점 ${UI}:1 · 미달 ${fail}건`,
  "",
  "| 테마 | 앞 | 뒤 | 대비 | 기준 | 결과 | 용도 |",
  "|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.join(" | ")} |`),
  "",
].join("\n");
writeFileSync(join(here, "dist", "contrast-report.md"), md);
console.log(rows.filter((r) => r[5] === "미달").map((r) => `미달: [${r[0]}] ${r[1]} on ${r[2]} = ${r[3]} (기준 ${r[4]})`).join("\n") || "모든 쌍 통과");
console.log(`검사 ${rows.length}쌍, 미달 ${fail}건 → tokens/dist/contrast-report.md`);
process.exit(fail ? 1 : 0);

// 5812 UI KIT 토큰 빌드. 의존성 없음. 실행: node tokens/build.mjs
// 입력: tokens/source/*.json (DTCG 형식: $value, $type, {참조})
// 출력: tokens/dist/{tokens.css, tailwind-theme.css, tokens.ts, tokens.resolved.json}
//       + code/src/kit/tokens/ 에 같은 파일 복사(생성물, 직접 고치지 않는다)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = (f) => JSON.parse(readFileSync(join(here, "source", f), "utf8"));

const brand = src("brand.json");
const primitive = src("primitive.json");
const light = src("semantic.light.json");
const dark = src("semantic.dark.json");
const typography = src("typography.json");
const component = src("component.json");

// ---------- 평탄화와 참조 풀기 ----------
function flatten(obj, prefix = [], inheritedType, out = {}) {
  const type = obj.$type ?? inheritedType;
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith("$")) continue;
    if (v && typeof v === "object" && "$value" in v) {
      out[[...prefix, k].join(".")] = { value: v.$value, type: v.$type ?? type };
    } else if (v && typeof v === "object") {
      flatten(v, [...prefix, k], type, out);
    }
  }
  return out;
}

const base = { ...flatten(brand), ...flatten(primitive) };
const errors = [];

function resolve(value, table, trail = []) {
  if (typeof value === "string") {
    const m = value.match(/^\{([^}]+)\}$/);
    if (m) {
      const key = m[1];
      if (trail.includes(key)) { errors.push(`순환 참조: ${[...trail, key].join(" → ")}`); return value; }
      const hit = table[key];
      if (!hit) { errors.push(`없는 참조: {${key}}`); return value; }
      return resolve(hit.value, table, [...trail, key]);
    }
    return value;
  }
  if (Array.isArray(value)) return value.map((v) => resolve(v, table, trail));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, table, trail)]));
  }
  return value;
}

const resolveAll = (flat) =>
  Object.fromEntries(Object.entries(flat).map(([k, t]) => [k, { ...t, value: resolve(t.value, base) }]));

const prim = resolveAll(base);
const sLight = resolveAll(flatten(light));
const sDark = resolveAll(flatten(dark));
const typo = resolveAll(flatten(typography));
const comp = resolveAll(flatten(component));

// 밝음/어두움 키가 같은지 검사
const lk = Object.keys(sLight).sort().join("|");
const dk = Object.keys(sDark).sort().join("|");
if (lk !== dk) {
  const a = new Set(Object.keys(sLight)), b = new Set(Object.keys(sDark));
  for (const k of a) if (!b.has(k)) errors.push(`어두운 테마에 없음: ${k}`);
  for (const k of b) if (!a.has(k)) errors.push(`밝은 테마에 없음: ${k}`);
}
if (errors.length) {
  console.error("토큰 오류:\n- " + errors.join("\n- "));
  process.exit(1);
}

// ---------- 값 → CSS 문자열 ----------
const cssVal = (t) => {
  const v = t.value;
  if (t.type === "cubicBezier") return `cubic-bezier(${v.join(", ")})`;
  if (t.type === "fontFamily") return (Array.isArray(v) ? v : [v]).map((f) => (/[\s]/.test(f) && !f.includes("-apple") ? `"${f}"` : f)).join(", ");
  return String(v);
};
const kebab = (path) => path.replace(/\./g, "-");

// ---------- tokens.css ----------
const lines = [];
const push = (s = "") => lines.push(s);
push("/* 생성물: tokens/build.mjs 가 만든다. 직접 고치지 말고 tokens/source/*.json 을 고친다. */");
push(":root {");
push("  /* 원시 토큰 */");
for (const [k, t] of Object.entries(prim)) {
  if (k.startsWith("brand.") && t.type !== "color") continue;
  if (["spring", "number"].includes(t.type) && !k.startsWith("z.")) continue;
  push(`  --k-${kebab(k)}: ${cssVal(t)};`);
}
push("  /* 컴포넌트 토큰 */");
for (const [k, t] of Object.entries(comp)) push(`  --k-${kebab(k)}: ${cssVal(t)};`);
push("  /* 글자 스타일 */");
for (const [k, t] of Object.entries(typo)) {
  const name = k.replace(/^text\./, "");
  push(`  --k-text-${name}: ${t.value.fontSize};`);
  push(`  --k-text-${name}-lh: ${t.value.lineHeight};`);
  push(`  --k-text-${name}-fw: ${t.value.fontWeight};`);
  push(`  --k-text-${name}-ls: ${t.value.letterSpacing};`);
}
push("  /* 움직임 배율: 움직임 줄이기·저사양에서 0이 된다. 이동 거리에 곱해 쓴다 */");
push("  --k-motion-move: 1;");
push("}");
push("");

function semanticBlock(selector, table, scheme) {
  push(`${selector} {`);
  push(`  color-scheme: ${scheme};`);
  for (const [k, t] of Object.entries(table)) {
    const name = k.startsWith("color.") ? `color-${k.slice(6)}` : kebab(k);
    push(`  --k-${name}: ${cssVal(t)};`);
  }
  // 블록 높이: 45도로 면을 쌓는 그림자. CI 입체 로고의 옆면을 옮긴 것
  for (const lvl of ["1", "2", "3", "4"]) {
    const px = parseInt(prim[`depth.${lvl}`].value, 10);
    const steps = Array.from({ length: px }, (_, i) => `${i + 1}px -${i + 1}px 0 var(--k-color-face)`).join(", ");
    push(`  --k-depth-shadow-${lvl}: ${steps};`);
  }
  push("}");
  push("");
}
semanticBlock(':root, [data-theme="light"]', sLight, "light");
semanticBlock('[data-theme="dark"]', sDark, "dark");
// 시스템 설정 따라가기: data-theme 이 없을 때만
push("@media (prefers-color-scheme: dark) {");
const before = lines.length;
semanticBlock(":root:not([data-theme])", sDark, "dark");
for (let i = before; i < lines.length; i++) lines[i] = "  " + lines[i];
push("}");
push("");
push("/* 움직임 등급. useMotionTier 가 <html data-motion> 을 정한다 */");
push("@media (prefers-reduced-motion: reduce) { :root:not([data-motion=\"full\"]) { --k-motion-move: 0; } }");
push('[data-motion="off"], [data-motion="lite"] { --k-motion-move: 0; }');
const tokensCss = lines.join("\n") + "\n";

// ---------- tailwind-theme.css (Tailwind v4) ----------
const tw = [];
tw.push("/* 생성물: tokens/build.mjs. Tailwind v4 테마. tokens.css 다음에 import 한다. */");
tw.push("/* 기본 팔레트를 지우고 KIT 색만 남긴다: 화면 코드가 임의 색(blue-500 등)을 못 쓰게 */");
tw.push("@theme inline {");
tw.push("  --color-*: initial;");
tw.push("  --color-transparent: transparent;");
tw.push("  --color-current: currentColor;");
for (const k of Object.keys(prim)) {
  if (!k.startsWith("color.") || k.startsWith("color.alpha")) continue;
  tw.push(`  --color-${k.slice(6).replace(/\./g, "-")}: var(--k-${kebab(k)});`);
}
for (const k of Object.keys(sLight)) {
  if (!k.startsWith("color.")) continue;
  const n = k.slice(6);
  tw.push(`  --color-${n}: var(--k-color-${n});`);
}
tw.push("  --font-sans: var(--k-font-family-sans);");
tw.push("  --font-mono: var(--k-font-family-mono);");
tw.push("  --radius-*: initial;");
for (const k of Object.keys(prim)) if (k.startsWith("radius.")) tw.push(`  --radius-${k.slice(7)}: var(--k-${kebab(k)});`);
tw.push("  --shadow-*: initial;");
for (const k of Object.keys(sLight)) if (k.startsWith("shadow.")) tw.push(`  --shadow-${k.slice(7)}: var(--k-${kebab(k)});`);
for (const l of ["1", "2", "3", "4"]) tw.push(`  --shadow-depth-${l}: var(--k-depth-shadow-${l});`);
tw.push("  --text-*: initial;");
for (const k of Object.keys(typo)) {
  const n = k.replace(/^text\./, "");
  tw.push(`  --text-${n}: var(--k-text-${n});`);
  tw.push(`  --text-${n}--line-height: var(--k-text-${n}-lh);`);
  tw.push(`  --text-${n}--font-weight: var(--k-text-${n}-fw);`);
  tw.push(`  --text-${n}--letter-spacing: var(--k-text-${n}-ls);`);
}
for (const k of Object.keys(prim)) if (k.startsWith("easing.")) tw.push(`  --ease-${k.slice(7)}: var(--k-${kebab(k)});`);
tw.push("}");
// breakpoint 는 미디어 쿼리 안에서 var() 를 못 쓰므로 값을 직접 넣는다
tw.push("@theme {");
for (const [k, t] of Object.entries(prim)) if (k.startsWith("breakpoint.")) tw.push(`  --breakpoint-${k.slice(11)}: ${t.value};`);
for (const [k, t] of Object.entries(prim)) if (k.startsWith("duration.")) tw.push(`  --duration-${k.slice(9)}: ${t.value};`);
for (const [k, t] of Object.entries(prim)) if (k.startsWith("z.")) tw.push(`  --z-index-${k.slice(2)}: ${t.value};`);
tw.push("}");
const twCss = tw.join("\n") + "\n";

// ---------- tokens.ts (움직임 값을 JS에서 쓰기 위해) ----------
const ms = (s) => parseInt(String(s), 10);
const pick = (prefix, fn) =>
  Object.fromEntries(Object.entries(prim).filter(([k]) => k.startsWith(prefix)).map(([k, t]) => [k.slice(prefix.length), fn(t.value)]));
const ts = `// 생성물: tokens/build.mjs. 직접 고치지 않는다.
/** 시간(ms) */
export const duration = ${JSON.stringify(pick("duration.", ms), null, 2)} as const;
/** 시간(초): Motion 의 transition.duration 용 */
export const durationS = ${JSON.stringify(pick("duration.", (v) => ms(v) / 1000), null, 2)} as const;
/** 가속 곡선: Motion 은 배열, GSAP/CSS 는 css 문자열 */
export const easing = ${JSON.stringify(pick("easing.", (v) => v), null, 2)} as const;
export const easingCss = ${JSON.stringify(pick("easing.", (v) => `cubic-bezier(${v.join(", ")})`), null, 2)} as const;
/** 차례 등장 간격(초) */
export const stagger = ${JSON.stringify(pick("stagger.", (v) => ms(v) / 1000), null, 2)} as const;
/** 스프링: Motion transition 에 그대로 펼쳐 쓴다 ({ type: "spring", ...spring.snappy }) */
export const spring = ${JSON.stringify(pick("spring.", (v) => v), null, 2)} as const;
export const breakpoint = ${JSON.stringify(pick("breakpoint.", (v) => v), null, 2)} as const;
export const zIndex = ${JSON.stringify(pick("z.", (v) => v), null, 2)} as const;
export const brand = ${JSON.stringify(Object.fromEntries(Object.entries(prim).filter(([k, t]) => k.startsWith("brand.") && t.type === "color").map(([k, t]) => [k.slice(6), t.value])), null, 2)} as const;
`;

// ---------- tokens.resolved.json (Figma 변수·다른 도구용) ----------
const resolvedJson = {
  $description: "모든 참조를 푼 값. Figma 변수 가져오기, 문서, 다른 플랫폼용.",
  primitive: Object.fromEntries(Object.entries(prim).map(([k, t]) => [k, t.value])),
  semantic: {
    light: Object.fromEntries(Object.entries(sLight).map(([k, t]) => [k, t.value])),
    dark: Object.fromEntries(Object.entries(sDark).map(([k, t]) => [k, t.value])),
  },
  typography: Object.fromEntries(Object.entries(typo).map(([k, t]) => [k, t.value])),
  component: Object.fromEntries(Object.entries(comp).map(([k, t]) => [k, t.value])),
};

// ---------- figma.variables.json (Figma 변수로 옮기기용) ----------
// 형식은 Figma Plugin API 의 개념(컬렉션·모드·resolvedType·scopes·별칭·codeSyntax)을 따른 KIT 자체 형식.
// 원시 색은 scopes 를 비워 선택 목록에서 숨기고, 화면에는 의미 변수만 쓰게 한다.
// clamp(최소, 가변, 최대) 는 Figma 에서 가장 큰 값(넓은 화면)으로 옮긴다
const rem = (v) => (typeof v === "string" && v.startsWith("clamp(") ? rem(v.slice(6, -1).split(",").pop().trim()) : typeof v === "string" && v.endsWith("rem") ? parseFloat(v) * 16 : typeof v === "string" && v.endsWith("px") ? parseFloat(v) : Number(v));
function rgba(str) {
  const s = String(str).trim();
  let m = s.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: m[2] ? parseInt(m[2], 16) / 255 : 1 };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[/,]\s*([\d.]+))?\s*\)$/);
  if (m) return { r: +m[1] / 255, g: +m[2] / 255, b: +m[3] / 255, a: m[4] === undefined ? 1 : +m[4] };
  throw new Error(`색으로 읽지 못함: ${s}`);
}
const round = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v * 10000) / 10000]));
const hexOf = (str) => {
  const c = rgba(str);
  const h = (x) => Math.round(x * 255).toString(16).padStart(2, "0").toUpperCase();
  return `#${h(c.r)}${h(c.g)}${h(c.b)}${c.a < 1 ? h(c.a) : ""}`;
};
const COL = { brand: "5812/Brand", prim: "5812/Primitive", sem: "5812/Semantic", comp: "5812/Component" };
const figmaName = (key) => key.replace(/\./g, "/");
const aliasOf = (raw) => {
  const m = typeof raw === "string" && raw.match(/^\{([^}]+)\}$/);
  if (!m) return null;
  return { type: "VARIABLE_ALIAS", collection: m[1].startsWith("brand.") ? COL.brand : COL.prim, name: figmaName(m[1]) };
};
const colorScopes = (name) => {
  if (/^(fg|link)|-(fg|text)$/.test(name)) return ["TEXT_FILL", "SHAPE_FILL"];
  if (/^(border|ring)/.test(name)) return ["STROKE_COLOR"];
  if (/^(face|accent)/.test(name)) return ["ALL_FILLS", "STROKE_COLOR", "EFFECT_COLOR"];
  return ["FRAME_FILL", "SHAPE_FILL"];
};
const rawBrand = flatten(brand), rawPrim = flatten(primitive), rawLight = flatten(light), rawDark = flatten(dark);
const figmaValue = (raw, resolved, type) =>
  aliasOf(raw) ?? (type === "color" ? round(rgba(resolved)) : type === "fontFamily" ? (Array.isArray(resolved) ? resolved[0] : resolved) : rem(resolved));
const variable = (name, type, scopes, valuesByMode, resolvedByMode, codeSyntax, extra = {}) => ({
  name, resolvedType: type, scopes, valuesByMode, resolvedValuesByMode: resolvedByMode, codeSyntax: { WEB: codeSyntax }, ...extra,
});
const figmaCollections = [];
{
  const vars = [];
  for (const [k, t] of Object.entries(rawBrand)) {
    if (t.type === "color") vars.push(variable(figmaName(k), "COLOR", [], { Value: round(rgba(t.value)) }, { Value: hexOf(t.value) }, `var(--k-${kebab(k)})`, { hiddenFromPublishing: true }));
    if (t.type === "fontFamily") vars.push(variable(figmaName(k), "STRING", ["FONT_FAMILY"], { Value: t.value[0] }, { Value: t.value[0] }, `var(--k-font-family-sans)`));
  }
  figmaCollections.push({ name: COL.brand, modes: ["Value"], variables: vars });
}
{
  const vars = [];
  for (const [k, t] of Object.entries(rawPrim)) {
    const r = prim[k].value;
    if (t.type === "color") vars.push(variable(figmaName(k), "COLOR", [], { Value: figmaValue(t.value, r, "color") }, { Value: hexOf(r) }, `var(--k-${kebab(k)})`, { hiddenFromPublishing: true }));
    else if (k.startsWith("radius.")) vars.push(variable(figmaName(k), "FLOAT", ["CORNER_RADIUS"], { Value: rem(r) }, { Value: rem(r) }, `var(--k-${kebab(k)})`));
    else if (k.startsWith("depth.")) vars.push(variable(figmaName(k), "FLOAT", ["EFFECT_FLOAT"], { Value: rem(r) }, { Value: rem(r) }, `var(--k-${kebab(k)})`, { description: "블록 높이: 45도 단색 면을 이만큼 쌓는다(effectStyles 의 depth-*)" }));
  }
  // 간격: 4px 단위 중 지침이 허용한 단계만
  for (const n of [1, 2, 3, 4, 6, 8, 12, 16, 24]) vars.push(variable(`space/${n}`, "FLOAT", ["GAP", "WIDTH_HEIGHT"], { Value: n * 4 }, { Value: n * 4 }, `calc(var(--k-space-unit) * ${n})`));
  figmaCollections.push({ name: COL.prim, modes: ["Value"], variables: vars });
}
{
  const vars = [];
  for (const [k, t] of Object.entries(rawLight)) {
    if (t.type !== "color") continue;
    const n = k.slice(6);
    vars.push(variable(
      `color/${n}`, "COLOR", colorScopes(n),
      { Light: figmaValue(t.value, sLight[k].value, "color"), Dark: figmaValue(rawDark[k].value, sDark[k].value, "color") },
      { Light: hexOf(sLight[k].value), Dark: hexOf(sDark[k].value) },
      `var(--k-color-${n})`,
    ));
  }
  figmaCollections.push({ name: COL.sem, modes: ["Light", "Dark"], variables: vars });
}
{
  const vars = [];
  for (const [k, t] of Object.entries(comp)) {
    const scope = k.startsWith("control.") || k.startsWith("icon.") || k.startsWith("layout.") ? ["WIDTH_HEIGHT"] : k.startsWith("focus.") ? ["STROKE_FLOAT"] : [];
    vars.push(variable(figmaName(k), "FLOAT", scope, { Value: rem(t.value) }, { Value: rem(t.value) }, `var(--k-${kebab(k)})`));
  }
  figmaCollections.push({ name: COL.comp, modes: ["Value"], variables: vars });
}
// 그림자 문자열 → Figma DROP_SHADOW 목록
const parseShadow = (str) =>
  str.split(/,(?![^(]*\))/).map((part) => {
    const p = part.trim();
    const color = p.match(/(rgba?\([^)]*\)|#[0-9a-f]{6,8})/i)[1];
    const [x, y, blur = "0", spread = "0"] = p.replace(color, "").trim().split(/\s+/);
    return { type: "DROP_SHADOW", offset: { x: rem(x), y: rem(y) }, radius: rem(blur), spread: rem(spread), color: round(rgba(color)) };
  });
const effectStyles = [];
for (const [mode, table] of [["Light", sLight], ["Dark", sDark]]) {
  for (const [k, t] of Object.entries(table)) if (k.startsWith("shadow.")) effectStyles.push({ name: `${mode}/${k.slice(7)}`, effects: parseShadow(t.value) });
  for (const l of ["1", "2", "3", "4"]) {
    const px = rem(prim[`depth.${l}`].value);
    const face = round(rgba(table["color.face"].value));
    effectStyles.push({
      name: `${mode}/depth-${l}`,
      description: "블록 높이. 1px 씩 오른쪽 위로 단색 면을 쌓는다. 색은 color/face 변수에 묶는다",
      boundColorVariable: { collection: COL.sem, name: "color/face" },
      effects: Array.from({ length: px }, (_, i) => ({ type: "DROP_SHADOW", offset: { x: i + 1, y: -(i + 1) }, radius: 0, spread: 0, color: face })),
    });
  }
}
const textStyles = Object.entries(typo).map(([k, t]) => ({
  name: k.replace(/^text\./, ""),
  fontFamily: prim["font.family.sans"] ? prim["font.family.sans"].value[0] : "Pretendard",
  fontSize: rem(t.value.fontSize),
  lineHeight: { unit: "PERCENT", value: Math.round(parseFloat(t.value.lineHeight) * 100) },
  fontWeight: t.value.fontWeight,
  letterSpacing: { unit: "PERCENT", value: Math.round(parseFloat(t.value.letterSpacing) * 1000) / 10 },
  codeSyntax: { WEB: `text-${k.replace(/^text\./, "")}` },
}));
const figmaJson = {
  $description:
    "5812 UI KIT → Figma 변수. tokens/build.mjs 가 만든다(직접 고치지 않음). valuesByMode 는 Figma Plugin API 의 setValueForMode 에 넣는 값(색은 0~1 RGBA, 별칭은 VARIABLE_ALIAS), resolvedValuesByMode 는 사람이 확인하는 값(hex·px). scopes 가 빈 변수는 선택 목록에서 숨긴다(원시 값은 의미 변수를 거쳐 쓴다).",
  format: "5812-figma-variables/1",
  units: "px (1rem = 16px)",
  collections: figmaCollections,
  textStyles,
  effectStyles,
  notRepresented: ["easing.*, spring.*, duration.*: Figma 변수에 곡선·스프링 형식이 없어 넣지 않았다(MOTION.md 참고)", "z.*, breakpoint.*: 디자인 도구에서 쓰지 않는 값"],
};

// ---------- tailwind.v3.preset.cjs (Tailwind v3 프로젝트용) ----------
// 색은 CSS 변수를 color-mix 로 감싸 bg-primary/50 같은 투명도 수정자도 동작하게 한다.
const v3color = (n) => `color-mix(in srgb, var(--k-color-${n}) calc(<alpha-value> * 100%), transparent)`;
const v3colors = {};
for (const k of Object.keys(prim)) if (k.startsWith("color.") && !k.startsWith("color.alpha")) {
  const [, group, step] = k.split(".");
  (v3colors[group] ??= {})[step] = v3color(`${group}-${step}`);
}
for (const k of Object.keys(sLight)) if (k.startsWith("color.")) v3colors[k.slice(6)] = v3color(k.slice(6));
const v3 = {
  darkMode: ["variant", ['&:where([data-theme="dark"], [data-theme="dark"] *)', '@media (prefers-color-scheme: dark) { &:where(:root:not([data-theme]), :root:not([data-theme]) *) }']],
  theme: {
    colors: { transparent: "transparent", current: "currentColor", ...v3colors },
    fontFamily: { sans: "var(--k-font-family-sans)", mono: "var(--k-font-family-mono)" },
    borderRadius: Object.fromEntries(Object.keys(prim).filter((k) => k.startsWith("radius.")).map((k) => [k.slice(7), `var(--k-${kebab(k)})`])),
    boxShadow: {
      ...Object.fromEntries(Object.keys(sLight).filter((k) => k.startsWith("shadow.")).map((k) => [k.slice(7), `var(--k-${kebab(k)})`])),
      ...Object.fromEntries(["1", "2", "3", "4"].map((l) => [`depth-${l}`, `var(--k-depth-shadow-${l})`])),
      none: "none",
    },
    fontSize: Object.fromEntries(Object.keys(typo).map((k) => {
      const n = k.replace(/^text\./, "");
      return [n, [`var(--k-text-${n})`, { lineHeight: `var(--k-text-${n}-lh)`, fontWeight: `var(--k-text-${n}-fw)`, letterSpacing: `var(--k-text-${n}-ls)` }]];
    })),
    screens: Object.fromEntries(Object.entries(prim).filter(([k]) => k.startsWith("breakpoint.")).map(([k, t]) => [k.slice(11), t.value])),
    extend: {
      transitionDuration: Object.fromEntries(Object.entries(prim).filter(([k]) => k.startsWith("duration.")).map(([k, t]) => [k.slice(9), t.value])),
      transitionTimingFunction: Object.fromEntries(Object.keys(prim).filter((k) => k.startsWith("easing.")).map((k) => [k.slice(7), `var(--k-${kebab(k)})`])),
      zIndex: Object.fromEntries(Object.entries(prim).filter(([k]) => k.startsWith("z.")).map(([k, t]) => [k.slice(2), String(t.value)])),
    },
  },
};
const v3js = `// 생성물: tokens/build.mjs. Tailwind v3 프리셋. tokens.css 를 전역 CSS 로 먼저 불러온 뒤
// tailwind.config.js 에서 presets: [require("./tailwind.v3.preset.cjs")] 로 쓴다.
// KIT 의 depth-*, hit-area, pb-safe 같은 유틸리티와 dark/calm 변형은 v4 용 kit.css 에만 있다(v3 에서는 직접 옮겨야 함).
module.exports = ${JSON.stringify(v3, null, 2)};
`;

// ---------- 쓰기 ----------
const outs = [join(here, "dist"), join(here, "..", "code", "src", "kit", "tokens")];
for (const dir of outs) {
  if (!existsSync(dirname(dir))) continue;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "tokens.css"), tokensCss);
  writeFileSync(join(dir, "tailwind-theme.css"), twCss);
  writeFileSync(join(dir, "tokens.ts"), ts);
}
writeFileSync(join(here, "dist", "tokens.resolved.json"), JSON.stringify(resolvedJson, null, 2) + "\n");
writeFileSync(join(here, "dist", "figma.variables.json"), JSON.stringify(figmaJson, null, 2) + "\n");
writeFileSync(join(here, "dist", "tailwind.v3.preset.cjs"), v3js);
const figmaCount = figmaCollections.reduce((n, c) => n + c.variables.length, 0);
console.log(`Figma 변수 ${figmaCount}개(컬렉션 ${figmaCollections.length}) · 글자 스타일 ${textStyles.length} · 효과 스타일 ${effectStyles.length} · Tailwind v3 프리셋`);

const count = Object.keys(prim).length + Object.keys(sLight).length * 2 + Object.keys(typo).length + Object.keys(comp).length;
console.log(`토큰 빌드 완료: 원시 ${Object.keys(prim).length}, 의미 ${Object.keys(sLight).length}×2(밝음/어두움), 글자 ${Object.keys(typo).length}, 컴포넌트 ${Object.keys(comp).length} (합 ${count})`);
console.log(`출력: ${outs.filter((d) => existsSync(d)).join(", ")}`);

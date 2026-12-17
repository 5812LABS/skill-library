// 라이브러리 대조표 + 플랫폼 대조표 → 00-component-matrix.md (5812 KIT 열 추가)
// 실행: node research/tools/merge-matrix.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..");
const norm = (k) =>
  k
    .replace(/\(.*?\)/g, "")
    .replace(/\s+/g, "")
    .toLowerCase();

function parse(file) {
  const rows = new Map();
  let header = null;
  for (const line of readFileSync(join(dir, file), "utf8").split("\n")) {
    if (!line.startsWith("|") || line.startsWith("|---")) continue;
    const cells = line.split("|").slice(1, -1).map((c) => c.trim());
    if (cells[0] === "표준 부품" || cells[0] === "부품") {
      header ??= cells.slice(1);
      continue;
    }
    if (!header) continue;
    rows.set(norm(cells[0]), { name: cells[0], cells: cells.slice(1) });
  }
  return { header, rows };
}

const lib = parse("matrix-part-libraries.md");
const plat = parse("matrix-part-platforms.md");

// 5812 KIT: ✅ = 1차 코드에 있음(이름) / P0·P1·P2 = 우선순위(CATALOG.md 와 같다) / ✕ = 넣지 않음
const kit = {
  button: "✅ Button", iconbutton: "✅ IconButton", buttongroup: "P1", toggle: "P1", "togglegroup/segmentedcontrol": "✅ SegmentedControl",
  fab: "✕ (웹뷰 앱은 BottomNav·고정 CTA로)", link: "P0 (Link)", "copybutton": "P2", "textfield/input": "✅ TextField", textarea: "P0", select: "✅ Select(기본 선택 상자)",
  nativeselect: "✅ Select", "combobox/autocomplete": "P0 (헤드리스 층)", checkbox: "✅ Checkbox", radiogroup: "✅ RadioCards", switch: "✅ Switch", slider: "P1",
  numberinput: "P1 (Stepper)", "pininput/otp": "✅ OtpField", datepicker: "P1 (헤드리스 층)", calendar: "P1", timepicker: "P2", colorpicker: "✕ (필요 시 React Aria)",
  fileupload: "P1", rating: "P2", tagsinput: "P2", "field/label/form": "✅ Field", passwordinput: "✅ PasswordField", searchfield: "P0",
  tabs: "✅ Tabs", breadcrumb: "P1", pagination: "P1", navigationmenu: "P2", menubar: "✕", dropdownmenu: "P0 (헤드리스 층)", contextmenu: "P2",
  sidebar: "P1", bottomnavigation: "✅ BottomNav", navigationrail: "P2", "drawer/sheet": "✅ Sheet", "steps/stepper": "P1", "command": "P2",
  "toolbar/appbar": "✅ TopBar", "dialog/modal": "✅ Dialog", alertdialog: "✅ Dialog role=alertdialog", popover: "P0 (헤드리스 층)", tooltip: "P0",
  hovercard: "✕", card: "✅ Card", accordion: "P0", collapsible: "P0 (Accordion 과 같이)", separator: "✅ Divider", scrollarea: "✕ (기본 스크롤)",
  resizable: "✕", carousel: "P1 (Onboarding 에서 추출)", aspectratio: "✕ (CSS aspect-ratio)", avatar: "✅ Avatar", badge: "✅ Badge", "tag/chip": "P0",
  table: "P0", datatable: "P1", list: "✅ ListGroup·ListItem", image: "P2", icon: "lucide-react 사용", kbd: "P2", code: "P2", stat: "✅ Stat",
  timeline: "P2", treeview: "P2", chart: "P2 (dataviz 규칙 별도)", qrcode: "✕", marquee: "✕ (장식)", "alert/banner": "✅ Alert", "toast/snackbar": "✅ Toaster·toast()",
  progress: "✅ Progress", progresscircle: "✅ Spinner", spinner: "✅ Spinner", skeleton: "✅ Skeleton", emptystate: "✅ EmptyState", status: "✅ Badge dot",
  meter: "P2", "box/stack/grid/container": "✕ (Tailwind 유틸로)", portal: "✕ (<dialog> top layer)", visuallyhidden: "Tailwind sr-only", focustrap: "✕ (<dialog> 기본)",
  "themeprovider/colormode": "✅ useTheme·setTheme", "pagecontrol": "✅ Onboarding 안 쪽 표시", "pull-to-refresh": "P2", swipeactions: "P2", sharesheet: "P2 (navigator.share)",
  searchscopebar: "P2",
  // 추가 행(각 표의 아래쪽)
  "채팅/aiui": "P2 (채팅 패턴)", "typography/text": "✕ (text-* 토큰 클래스)", richtexteditor: "✕", listbox: "P0 (Combobox 와 같이)", editable: "P2",
  tour: "P2", floatingpanel: "✕", colorswatch: "✕", transferlist: "✕", outline: "P2", "timer/timestamp": "P1 (Intl 포맷)", direction: "✕ (RTL 미대상)",
  "포맷터": "P1 (원·날짜 포맷)", "조건부렌더유틸": "✕", skipnav: "P0 (본문 바로가기)", closebutton: "✅ IconButton", downloadtrigger: "✕",
  virtualizer: "P2", draganddrop: "P2", progresslist: "P2", navigationtree: "✕", cspprovider: "✕", overlaymanager: "✕ (<dialog>)", lightbox: "P2",
  splitbutton: "P2", "fabmenu/speeddial": "✕", actionsheet: "✅ Sheet(행동 목록)", disclosure: "P0 (Accordion)", "treeview/outlineview": "P2",
  "splitter/splitview": "✕", "meter/gauge": "P2", label: "✅ Field", feed: "P1 (무한 스크롤 목록)", landmarks: "✅ 패턴의 header·main·nav",
  "image/mediaview": "P2", editmenu: "✕ (OS 기본)", scrollview: "✕", virtualkeyboard: "✅ interactive-widget·inputmode", "statusbar/notifications/widgets": "✕ (네이티브)",
  ornament: "✕", "lockup/box": "✕",
};

const keys = [...new Set([...lib.rows.keys(), ...plat.rows.keys()])];
const head = ["표준 부품", ...lib.header, ...plat.header, "**5812 KIT**"];
const out = [
  "# 00 · 컴포넌트 전체 대조표 (합본)",
  "",
  "생성: `research/tools/merge-matrix.mjs` 가 `matrix-part-libraries.md`(shadcn·Chakra·Astryx·Base UI·React Aria)와 `matrix-part-platforms.md`(Material 3·Apple HIG·WAI-ARIA APG)를 합쳤다. 확인 날짜 2026-12-16.",
  "",
  "- 셀: 그 출처의 자체 이름 / `—` 없음 / `?` 확인 못 함 / 빈칸 = 그 표에서 다루지 않은 행",
  "- **5812 KIT** 열: `✅ 이름` = 1차 코드에 있음 · `P0` 다음 차례(앱 출시에 필요) · `P1` 그다음 · `P2` 필요할 때 · `✕` 넣지 않음(이유)",
  "",
  `| ${head.join(" | ")} |`,
  `|${head.map(() => "---").join("|")}|`,
];
let done = 0, p0 = 0;
for (const k of keys) {
  const l = lib.rows.get(k), p = plat.rows.get(k);
  const name = (l ?? p).name;
  const kk = kit[k] !== undefined ? k : undefined;
  const status = kk ? kit[kk] : "";
  if (status.startsWith("✅")) done++;
  if (status.startsWith("P0")) p0++;
  out.push(`| ${name} | ${(l?.cells ?? lib.header.map(() => "")).join(" | ")} | ${(p?.cells ?? plat.header.map(() => "")).join(" | ")} | ${status} |`);
}
out.push("", `합계: 행 ${keys.length}개 · KIT 1차 구현 ${done}행 · P0 ${p0}행`, "");
writeFileSync(join(dir, "00-component-matrix.md"), out.join("\n"));
console.log(`rows ${keys.length}, done ${done}, p0 ${p0}`);

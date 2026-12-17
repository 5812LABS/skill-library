// 흐름 시험: 실제 브라우저(설치된 Edge/Chrome)로 빌드 결과를 열어 사람이 하는 순서대로 눌러 본다.
// 실행: npm run build → npm test   (BASE_URL 을 주면 그 서버를 쓴다)
// 무엇을 보나
//  - 실패한 뒤 되살아나는 길: 로그인 거절 → 재입력 성공, 결제 거절 → 다른 카드로 성공, 목록 불러오기 실패 → 다시 불러오기
//  - 오류 요약이 초점을 받는지(키보드·화면 읽기 사용자)
//  - 320 · 360 · 390 · 1024 · 1366 너비에서 가로로 넘치지 않는지(모든 구역과 모든 상황 화면)
//  - 떠 있는 층(Combobox · DropdownMenu · ResponsiveSheet)이 열리고 닫히는지
//  - 콘솔 오류 · 페이지 오류가 0 인지
import { openHarness } from "./browser.mjs";
import { measureTargets } from "./target-size.mjs";

const h = await openHarness();
const results = [];
const pageErrors = [];

async function check(name, fn, { width = 390, height = 844, query = "" } = {}) {
  const ctx = await h.browser.newContext({ viewport: { width, height }, locale: "ko-KR", hasTouch: width < 500, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && pageErrors.push(`${name}: ${m.text()}`));
  page.on("pageerror", (e) => pageErrors.push(`${name}: ${e.message}`));
  const t0 = Date.now();
  try {
    if (query !== null) {
      await page.goto(h.base + query, { waitUntil: "networkidle" });
      await page.waitForSelector("[data-ready]");
    }
    await fn(page);
    results.push({ name, ok: true, ms: Date.now() - t0 });
  } catch (e) {
    results.push({ name, ok: false, ms: Date.now() - t0, error: String(e?.message ?? e).split("\n")[0] });
  } finally {
    await ctx.close();
  }
}
const assert = (cond, msg) => {
  if (!cond) throw new Error(msg);
};
const phone = (page) => page.locator("[data-phone]");

/* ---------- 1. 로그인: 형식 오류 → 서버 거절 → 성공 ---------- */
await check(
  "로그인: 빈 칸으로 보내면 오류 요약이 초점을 받는다",
  async (page) => {
    await phone(page).getByRole("button", { name: "로그인", exact: true }).click();
    const summary = phone(page).getByRole("alert").first();
    await summary.waitFor();
    const focused = await page.evaluate(() => document.activeElement?.getAttribute("role"));
    assert(focused === "alert", `초점이 오류 요약이 아니에요(${focused})`);
    assert(await phone(page).getByText("이메일 주소를 example@domain.com 형식으로").count(), "이메일 칸 오류가 없어요");
  },
  { query: "?theme=light&motion=off&view=scenes&scene=auth" },
);
await check(
  "로그인: 틀린 비밀번호 → 거절 안내(입력한 이메일 유지) → 바른 비밀번호로 성공",
  async (page) => {
    const p = phone(page);
    await p.getByLabel("이메일").fill("me@5812labs.com");
    await p.getByLabel("비밀번호", { exact: true }).fill("wrong-pass1");
    await p.getByRole("button", { name: "로그인", exact: true }).click();
    const rej = p.getByTestId("login-rejected");
    await rej.waitFor({ timeout: 5000 });
    assert(await rej.getByText("이메일이나 비밀번호가 맞지 않아요").count(), "거절 문구가 없어요");
    assert((await p.getByLabel("이메일").inputValue()) === "me@5812labs.com", "이메일 입력이 지워졌어요");
    const focusedTestId = await page.evaluate(() => document.activeElement?.getAttribute("data-testid"));
    assert(focusedTestId === "login-rejected", "거절 안내가 초점을 받지 않았어요");
    await p.getByLabel("비밀번호", { exact: true }).fill("block5812");
    await p.getByRole("button", { name: "로그인", exact: true }).click();
    await page.getByText("로그인했어요").waitFor({ timeout: 5000 });
  },
  { query: "?theme=light&motion=off&view=scenes&scene=auth" },
);

/* ---------- 2. 결제: 거절 → 다른 카드로 다시 → 완료 ---------- */
await check(
  "결제: 거절된 카드 → 안내·입력 유지 → 카드 번호만 바꿔 다시 결제 → 완료",
  async (page) => {
    const p = phone(page);
    await p.getByLabel("이메일").fill("buyer@example.com");
    await p.getByLabel("받는 분").fill("김하늘");
    await p.getByLabel("휴대폰").fill("01012345678");
    await p.getByLabel("우편번호").fill("06236");
    await p.getByLabel("주소", { exact: true }).fill("서울 강남구 테헤란로 1");
    await p.getByLabel("카드 번호").fill("4000000000000002");
    await p.getByLabel("유효기간").fill("1229");
    await p.getByLabel("보안코드").fill("123");
    await p.getByRole("button", { name: /결제하기/ }).click();
    const declined = p.getByTestId("pay-declined");
    await declined.waitFor({ timeout: 6000 });
    assert(await declined.getByText("결제하지 못했어요").count(), "거절 안내가 없어요");
    assert((await p.getByLabel("받는 분").inputValue()) === "김하늘", "배송지 입력이 지워졌어요");
    await p.getByLabel("카드 번호").fill("4111111111111111");
    await p.getByRole("button", { name: /결제하기/ }).click();
    await p.getByRole("heading", { name: "주문을 마쳤어요" }).waitFor({ timeout: 6000 });
  },
  { query: "?theme=light&motion=off&view=scenes&scene=checkout" },
);
await check(
  "결제: 빈 칸으로 보내면 오류 요약 링크가 해당 칸으로 초점을 옮긴다",
  async (page) => {
    const p = phone(page);
    await p.getByRole("button", { name: /결제하기/ }).click();
    const summary = p.getByRole("alert").first();
    await summary.waitFor();
    await summary.getByRole("link", { name: /우편번호/ }).click();
    const id = await page.evaluate(() => document.activeElement?.getAttribute("name"));
    assert(id === "postal", `초점이 우편번호 칸이 아니에요(${id})`);
  },
  { query: "?theme=light&motion=off&view=scenes&scene=checkout" },
);

/* ---------- 3. 표·목록: 불러오기 실패 → 다시 불러오기 → 고르고 숨기기 → 실행 취소 ---------- */
await check(
  "표·목록: 실패 안내 → 다시 불러오기 → 두 건 골라 숨기기 → 실행 취소",
  async (page) => {
    await page.getByRole("button", { name: "다시 불러오기" }).waitFor({ timeout: 5000 });
    await page.getByRole("button", { name: "다시 불러오기" }).click();
    await page.getByText("5812-1041").filter({ visible: true }).first().waitFor({ timeout: 5000 });
    const boxes = page.locator("[data-scene] input[type=checkbox]").filter({ visible: true });
    const n = await boxes.count();
    assert(n >= 3, `고르기 상자가 부족해요(${n})`);
    await boxes.nth(1).check();
    await boxes.nth(2).check();
    await page.getByText("2건 골랐어요").waitFor();
    await page.getByRole("button", { name: "목록에서 숨기기" }).click();
    await page.getByRole("button", { name: "실행 취소" }).click();
    await page.getByText("5812-1041").filter({ visible: true }).first().waitFor();
  },
  { width: 1366, height: 900, query: "?theme=light&motion=off&view=scenes&scene=list" },
);

/* ---------- 4. 검색: 결과 없음 → 검색어 지우기 ---------- */
await check(
  "검색: 결과 없음 안내 → 검색어 지우기로 돌아오기",
  async (page) => {
    const box = page.getByRole("searchbox", { name: "상품 검색" });
    await box.fill("없는상품이름");
    await page.getByText("에 맞는 결과가 없어요").waitFor({ timeout: 3000 });
    await page.getByRole("button", { name: "검색어 지우기" }).first().click();
    await page.getByText("최근 검색어").waitFor();
    await box.fill("블록");
    await page.getByText(/^결과 \d+개$/).waitFor();
  },
  { query: "?theme=light&motion=off&view=scenes&scene=search" },
);

/* ---------- 5. 떠 있는 층 ---------- */
await check(
  "Combobox: 글자로 거르고 Enter 없이 눌러 고른다",
  async (page) => {
    const input = page.getByRole("combobox", { name: "입금 은행" });
    await input.click();
    await input.fill("카카");
    const opt = page.getByRole("option", { name: "카카오뱅크" });
    await opt.waitFor();
    assert((await page.getByRole("option").count()) === 1, "거르기 결과가 1개가 아니에요");
    await opt.click();
    assert((await input.inputValue()) === "카카오뱅크", "고른 값이 입력칸에 없어요");
  },
  { width: 1280, height: 900, query: "?theme=light&motion=off&view=components" },
);
await check(
  "DropdownMenu: 키보드로 열고 Esc 로 닫으면 초점이 버튼으로 돌아온다",
  async (page) => {
    const trigger = page.getByRole("button", { name: "프로젝트 메뉴" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("menuitem", { name: "복제" }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("menu").waitFor({ state: "detached" });
    const label = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
    assert(label === "프로젝트 메뉴", `초점이 돌아오지 않았어요(${label})`);
  },
  { width: 1280, height: 900, query: "?theme=light&motion=off&view=components" },
);
for (const [w, kind] of [
  [390, "sheet"],
  [1280, "dialog"],
]) {
  await check(
    `ResponsiveSheet: ${w}px 에서는 ${kind === "sheet" ? "아래 시트" : "가운데 대화상자"}`,
    async (page) => {
      await page.getByRole("button", { name: "화면에 맞춰 열기" }).click();
      const dlg = page.getByRole("dialog", { name: "팀원 초대" });
      await dlg.waitFor();
      const box = await dlg.boundingBox();
      const vh = page.viewportSize().height;
      if (kind === "sheet") assert(Math.abs(box.y + box.height - vh) < 4, `아래에 붙어 있지 않아요(y=${box.y}, h=${box.height})`);
      else assert(box.y > 40 && box.y + box.height < vh - 40, `가운데가 아니에요(y=${box.y})`);
      await page.keyboard.press("Escape");
      await dlg.waitFor({ state: "hidden" });
    },
    { width: w, height: 844, query: "?theme=light&motion=off&view=components" },
  );
}

/* ---------- 5b. 키보드만으로: 로그인 끝까지 (마우스·터치 없이) ---------- */
await check(
  "키보드만: Tab 으로 칸을 옮겨 입력하고 Enter 로 로그인한다",
  async (page) => {
    const p = phone(page);
    await p.getByLabel("이메일").focus();
    await page.keyboard.type("me@5812labs.com");
    await page.keyboard.press("Tab");
    const onPw = await page.evaluate(() => document.activeElement?.getAttribute("name"));
    assert(onPw === "password", `Tab 다음이 비밀번호 칸이 아니에요(${onPw})`);
    await page.keyboard.type("block5812");
    await page.keyboard.press("Enter");
    await page.getByText("로그인했어요").waitFor({ timeout: 5000 });
    // 초점 고리가 보이는지: 키보드로 옮긴 칸의 outline 이 0 이 아니어야 한다
    await p.getByLabel("이메일").focus();
    await page.keyboard.press("Tab");
    // 입력칸은 outline 대신 테두리 색 + 3px 고리(box-shadow)로 초점을 보인다
    const ring = await page.evaluate(() => {
      const cs = getComputedStyle(document.activeElement);
      return { outline: cs.outlineStyle, shadow: cs.boxShadow };
    });
    assert(ring.outline !== "none" || (ring.shadow && ring.shadow !== "none"), `초점 표시가 없어요(${JSON.stringify(ring)})`);
  },
  { query: "?theme=light&motion=off&view=scenes&scene=auth" },
);

/* ---------- 5b-2. 키보드만으로: 상황 화면마다 주된 일을 끝낸다 ----------
 * Tab 으로만 옮겨 가 목표에 닿는지(닿지 못하면 실패), Enter·Space·글자 입력으로만 조작한다. 마우스·터치를 쓰지 않는다 */
async function tabTo(page, re, max = 160) {
  const seen = [];
  for (let i = 0; i < max; i++) {
    await page.keyboard.press("Tab");
    const name = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return "";
      return (el.getAttribute("aria-label") || el.labels?.[0]?.textContent || el.textContent || "").replace(/\s+/g, " ").trim();
    });
    if (re.test(name)) return name;
    seen.push(name.slice(0, 20));
  }
  throw new Error(`Tab ${max}번 안에 ${re} 에 닿지 못했어요. 지나간 곳: ${[...new Set(seen)].slice(-25).join(" | ")}`);
}
const kb = (scene) => ({ query: `?theme=light&motion=off&view=scenes&scene=${scene}` });

await check(
  "키보드만: 결제 칸을 채우고 결제를 마친다",
  async (page) => {
    for (const [re, v] of [[/^이메일$/, "buyer@example.com"], [/^받는 분$/, "김하늘"], [/^휴대폰$/, "01012345678"], [/^우편번호$/, "06236"], [/^주소$/, "서울 강남구 테헤란로 1"], [/^카드 번호$/, "4111111111111111"], [/^유효기간$/, "1229"], [/^보안코드$/, "123"]]) {
      await tabTo(page, re);
      await page.keyboard.type(v);
    }
    await tabTo(page, /결제하기/);
    await page.keyboard.press("Enter");
    await phone(page).getByRole("heading", { name: "주문을 마쳤어요" }).waitFor({ timeout: 6000 });
  },
  kb("checkout"),
);
await check(
  "키보드만: 검색어를 입력하고 결과로 옮겨 간다",
  async (page) => {
    await tabTo(page, /^상품 검색$/);
    await page.keyboard.type("펜");
    await phone(page).getByText(/^결과 \d+개$/).waitFor();
    const hit = await tabTo(page, /적층 펜꽂이/);
    assert(hit.includes("15,000원"), `결과 링크 이름이 이상해요(${hit})`);
  },
  kb("search"),
);
await check(
  "키보드만: 알림 받기를 켜고 알림 하나를 읽음 표시한다",
  async (page) => {
    await tabTo(page, /^배송 알림 받기$/);
    await page.keyboard.press("Enter");
    await phone(page).getByText("배송 알림을 켰어요").waitFor({ timeout: 4000 });
    await tabTo(page, /주문한 상품이 출발했어요 읽음 표시/);
    await page.keyboard.press("Enter");
    await phone(page).getByText("1개 안 읽음").waitFor();
  },
  kb("notifications"),
);
await check(
  "키보드만: 목록 실패 → 다시 불러오기 → 한 건 골라 숨기기",
  async (page) => {
    await phone(page).getByText("주문 목록을 불러오지 못했어요").waitFor();
    await tabTo(page, /^다시 불러오기$/);
    await page.keyboard.press("Enter");
    await phone(page).getByText("5812-1041").filter({ visible: true }).first().waitFor();
    await tabTo(page, /^5812-1041 고르기$/);
    await page.keyboard.press("Space");
    await tabTo(page, /^목록에서 숨기기$/, 40);
    await page.keyboard.press("Enter");
    await page.getByText("주문 1건을 목록에서 숨겼어요").waitFor();
  },
  kb("list"),
);
await check(
  "키보드만: 대시보드의 할 일 하나를 처리한다",
  async (page) => {
    await phone(page).getByText("오늘 매출").waitFor();
    await tabTo(page, /^발송 처리$/);
    await page.keyboard.press("Enter");
    await phone(page).getByText("발송 처리했어요").waitFor();
  },
  kb("dashboard"),
);
await check(
  "키보드만: 온보딩을 넘기고, 설정 저장 실패를 다시 시도하고, 탈퇴 확인 창을 Esc 로 닫는다",
  async (page) => {
    await tabTo(page, /^다음$/);
    await page.keyboard.press("Enter");
    await phone(page).getByRole("heading", { name: /주문한 물건이 어디쯤인지/ }).waitFor();
    await page.goto(h.base + "?theme=light&motion=off&view=scenes&scene=settings", { waitUntil: "networkidle" });
    await page.waitForSelector("[data-ready]");
    await tabTo(page, /^혜택 소식/);
    await page.keyboard.press("Space");
    await phone(page).getByTestId("save-failed").waitFor();
    await tabTo(page, /^다시 시도$/, 10);
    await page.keyboard.press("Enter");
    assert(await phone(page).getByRole("switch", { name: /혜택 소식/ }).isChecked(), "다시 시도한 뒤 스위치가 켜지지 않았어요");
    const trigger = await tabTo(page, /^회원 탈퇴$/);
    await page.keyboard.press("Enter");
    await page.getByRole("alertdialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("alertdialog").waitFor({ state: "hidden" });
    const back = await page.evaluate(() => document.activeElement?.textContent?.trim());
    assert(back === trigger, `Esc 뒤 초점이 ${trigger} 버튼으로 돌아오지 않았어요(${back})`);
  },
  kb("onboarding"),
);

/* ---------- 5c. 누르는 영역 44px: 390px 너비, 모든 구역과 상황 화면 ---------- */
await check(
  "누르는 영역 44px 이상 · 390px · 미리보기 전체와 상황 9개",
  async (page) => {
    const bad = [];
    const views = ["?view=components", "?view=motion", "?view=tokens", ...["auth", "checkout", "search", "notifications", "list", "dashboard", "states", "onboarding", "settings"].map((x) => `?view=scenes&scene=${x}`)];
    for (const v of views) {
      await page.goto(h.base + v + "&theme=light&motion=off", { waitUntil: "networkidle" });
      await page.waitForSelector("[data-ready]");
      await page.waitForTimeout(900);
      for (const b of await measureTargets(page, 44)) bad.push(`${v.replace("?view=", "")}: ${b}`);
    }
    assert(bad.length === 0, `${bad.length}곳: ${[...new Set(bad)].slice(0, 12).join(", ")}`);
  },
  { width: 390, height: 844, query: null },
);

/* ---------- 6. 가로 넘침: 모든 구역 · 모든 상황 화면 · 다섯 너비 ---------- */
const widths = [320, 360, 390, 1024, 1366];
const scenes = ["auth", "checkout", "search", "notifications", "list", "dashboard", "states", "onboarding", "settings"];
for (const w of widths) {
  await check(
    `가로 넘침 없음 · ${w}px · 전체 구역과 상황 ${scenes.length}개`,
    async (page) => {
      const over = [];
      const measure = async (label) => {
        const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
        if (r.sw > r.iw) over.push(`${label}: ${r.sw}>${r.iw}`);
      };
      await page.goto(h.base + "?theme=light&motion=off", { waitUntil: "networkidle" });
      await page.waitForSelector("[data-ready]");
      await measure("전체");
      for (const s of scenes) {
        await page.goto(h.base + `?theme=light&motion=off&view=scenes&scene=${s}`, { waitUntil: "networkidle" });
        await page.waitForSelector("[data-ready]");
        await page.waitForTimeout(150);
        await measure(s);
      }
      assert(over.length === 0, over.join(", "));
    },
    { width: w, height: 800, query: null },
  );
}

/* ---------- 7. 움직임 등급 끔: 3D 대신 정지 그림, WebGL 을 받지 않는다 ---------- */
await check(
  "움직임 끔: three.js 묶음을 내려받지 않는다",
  async (page) => {
    const js = [];
    page.on("request", (r) => r.url().endsWith(".js") && js.push(r.url()));
    await page.goto(h.base + "?theme=light&motion=off&view=motion", { waitUntil: "networkidle" });
    await page.waitForSelector("[data-ready]");
    assert(!js.some((u) => u.includes("block-field")), "끔 등급인데 3D 묶음을 받았어요");
  },
  { width: 1366, height: 900, query: null },
);

await h.close();

const pass = results.filter((r) => r.ok).length;
for (const r of results) console.log(`${r.ok ? "통과" : "실패"}  ${r.name}  (${r.ms}ms)${r.ok ? "" : "\n      → " + r.error}`);
console.log(`\n시험 ${results.length}개 중 ${pass}개 통과 · 콘솔/페이지 오류 ${pageErrors.length}건 · 브라우저 ${h.executablePath}`);
if (pageErrors.length) console.log(pageErrors.map((e) => "  - " + e).join("\n"));
process.exit(pass === results.length && pageErrors.length === 0 ? 0 : 1);

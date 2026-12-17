// 화면 캡처: 빌드 결과를 설치된 Edge/Chrome 으로 열어 찍는다. 브라우저를 내려받지 않는다.
// 실행: npm run build → npm run shots   (BASE_URL 을 주면 그 서버를 쓴다. 브라우저 경로는 BROWSER=)
// 너비는 5812 디자인 작업 지침의 다섯 단계(360 · 390 · 768 · 1280 · 1440)를 쓴다.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { openHarness } from "./browser.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "screenshots");
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (f.endsWith(".png")) rmSync(join(out, f));

const h = await openHarness();
const BASE = h.base;
const executablePath = h.executablePath;
const w1440 = { width: 1440, height: 900 };
const w1280 = { width: 1280, height: 800 };
const w768 = { width: 768, height: 1024 };
const w390 = { width: 390, height: 844 };
const w360 = { width: 360, height: 780 };
const desktop = w1440;
const mobile = w390;

const sceneTopFn = (page) =>
  page.evaluate(() => {
    const el = document.querySelector("[data-scene]");
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - (() => { const hd = document.querySelector("header"); return getComputedStyle(hd).position === "sticky" ? hd.offsetHeight + 8 : 8; })());
  });

const shots = [
  // [파일 이름, 쿼리, 뷰포트, 전체 페이지?, 추가 동작]
  ["01-desktop-light-full", "?theme=light&motion=full", w1440, true],
  ["02-desktop-dark-full", "?theme=dark&motion=full", w1440, true],
  ["03-hero-light-3d", "?theme=light&motion=full&view=motion", w1440, false],
  ["03b-hero-light-css3d-lite", "?theme=light&motion=lite&view=motion", w1280, false],
  ["04-hero-dark-motion-off", "?theme=dark&motion=off&view=motion", w1440, false],
  ["04b-hero-mobile-360", "?theme=light&motion=lite&view=motion", w360, true],
  ["05-components-light-1280", "?theme=light&motion=off&view=components", w1280, true],
  ["05b-components-dark-768", "?theme=dark&motion=off&view=components", w768, true],
  ["06-scene-auth-mobile-light", "?theme=light&motion=off&view=scenes&scene=auth", w390, false, "scene-top"],
  ["07-scene-auth-rejected-360", "?theme=light&motion=off&view=scenes&scene=auth", w360, false, "auth-rejected"],
  ["08-scene-checkout-mobile-dark", "?theme=dark&motion=off&view=scenes&scene=checkout", w390, false, "scene-top"],
  ["08b-scene-checkout-declined-390", "?theme=light&motion=off&view=scenes&scene=checkout", w390, false, "checkout-declined"],
  ["08c-scene-checkout-mobile-errors", "?theme=light&motion=off&view=scenes&scene=checkout", w390, false, "checkout-errors"],
  ["09-scene-checkout-wide-1440", "?theme=light&motion=off&view=scenes&scene=checkout", w1440, true, "wide"],
  ["10-scene-search-390", "?theme=light&motion=off&view=scenes&scene=search", w390, false, "scene-top"],
  ["10b-scene-search-empty-360", "?theme=dark&motion=off&view=scenes&scene=search", w360, false, "search-empty"],
  ["11-scene-notifications-390", "?theme=light&motion=off&view=scenes&scene=notifications", w390, false, "scene-top"],
  ["12-scene-list-error-1280", "?theme=light&motion=off&view=scenes&scene=list", w1280, false, "list-error"],
  ["12b-scene-list-picked-1280", "?theme=light&motion=off&view=scenes&scene=list", w1280, false, "list-picked"],
  ["12c-scene-list-cards-390", "?theme=dark&motion=off&view=scenes&scene=list", w390, false, "list-loaded"],
  ["13-scene-dashboard-1440", "?theme=light&motion=off&view=scenes&scene=dashboard", w1440, false, "wide-top"],
  ["13b-scene-dashboard-768", "?theme=dark&motion=off&view=scenes&scene=dashboard", w768, false, "scene-top"],
  ["14-scene-states-wide-1280", "?theme=light&motion=off&view=scenes&scene=states", w1280, true, "wide"],
  ["15-scene-onboarding-mobile-dark", "?theme=dark&motion=off&view=scenes&scene=onboarding", w390, false, "scene-top"],
  ["16-scene-settings-mobile-light-bottom", "?theme=light&motion=off&view=scenes&scene=settings", w390, false, "scene-bottom"],
  ["17-tokens-dark-1440", "?theme=dark&motion=off&view=tokens", w1440, true],
  ["18-dialog-light-1280", "?theme=light&motion=off&view=components", w1280, false, "dialog"],
  ["19-responsive-sheet-390", "?theme=light&motion=off&view=components", w390, false, "rsheet"],
  ["19b-responsive-sheet-1280", "?theme=light&motion=off&view=components", w1280, false, "rsheet"],
  ["20-menu-1280", "?theme=light&motion=off&view=components", w1280, false, "menu"],
  ["21-combobox-open-1280", "?theme=light&motion=off&view=components", w1280, false, "combobox"],
  ["08d-scene-checkout-done-390", "?theme=light&motion=off&view=scenes&scene=checkout", w390, false, "checkout-done"],
  ["10c-scene-search-loading-390", "?theme=light&motion=off&view=scenes&scene=search", w390, false, "state:불러오는 중"],
  ["10d-scene-search-error-360", "?theme=light&motion=off&view=scenes&scene=search", w360, false, "state:실패"],
  ["11b-scene-notifications-empty-390", "?theme=light&motion=off&view=scenes&scene=notifications", w390, false, "state:비어 있음"],
  ["11c-scene-notifications-error-360", "?theme=dark&motion=off&view=scenes&scene=notifications", w360, false, "state:실패"],
  ["11d-scene-notifications-loading-390", "?theme=light&motion=off&view=scenes&scene=notifications", w390, false, "state:불러오는 중"],
  ["12d-scene-list-empty-390", "?theme=light&motion=off&view=scenes&scene=list", w390, false, "state:비어 있음"],
  ["12e-scene-list-loading-1280", "?theme=light&motion=off&view=scenes&scene=list", w1280, false, "wide-state:불러오는 중"],
  ["13c-scene-dashboard-empty-1280", "?theme=light&motion=off&view=scenes&scene=dashboard", w1280, false, "wide-state:비어 있음"],
  ["13d-scene-dashboard-error-390", "?theme=light&motion=off&view=scenes&scene=dashboard", w390, false, "state:실패"],
  ["13e-scene-dashboard-loading-768", "?theme=light&motion=off&view=scenes&scene=dashboard", w768, false, "state:불러오는 중"],
  ["15b-scene-onboarding-2-390", "?theme=light&motion=off&view=scenes&scene=onboarding", w390, false, "onboarding-next"],
  ["16b-scene-settings-top-390", "?theme=light&motion=off&view=scenes&scene=settings", w390, false, "scene-top"],
  ["07b-scene-auth-submitting-390", "?theme=light&motion=off&view=scenes&scene=auth", w390, false, "auth-submitting"],
  ["08e-scene-checkout-processing-390", "?theme=light&motion=off&view=scenes&scene=checkout", w390, false, "checkout-processing"],
  ["16c-scene-settings-save-failed-390", "?theme=light&motion=off&view=scenes&scene=settings", w390, false, "settings-fail"],
  ["16d-scene-settings-withdraw-390", "?theme=light&motion=off&view=scenes&scene=settings", w390, false, "settings-withdraw"],
  ["12f-scene-list-hidden-undo-390", "?theme=light&motion=off&view=scenes&scene=list", w390, false, "list-hidden"],
  ["22-header-768", "?theme=light&motion=off&view=components", w768, false],
];

const browser = h.browser;
const log = [];
const consoleErrors = [];
for (const [name, query, viewport, fullPage, action] of shots) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, locale: "ko-KR", hasTouch: viewport.width < 500, isMobile: false });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(`${name}: ${m.text()}`));
  page.on("pageerror", (e) => consoleErrors.push(`${name}: ${e.message}`));
  await page.goto(BASE + query, { waitUntil: "networkidle" });
  await page.waitForSelector("[data-ready]");
  await page.evaluate(() => document.fonts.ready);
  if (action === "wide") await page.getByRole("radio", { name: "넓게" }).click();
  const ph = page.locator("[data-phone]");
  if (action === "auth-rejected") {
    await ph.getByLabel("이메일").fill("me@5812labs.com");
    await ph.getByLabel("비밀번호", { exact: true }).fill("wrong-pass1");
    await ph.getByRole("button", { name: "로그인", exact: true }).click();
    await ph.getByTestId("login-rejected").waitFor();
  }
  if (action === "checkout-declined") {
    for (const [l, v] of [["이메일", "buyer@example.com"], ["받는 분", "김하늘"], ["휴대폰", "01012345678"], ["우편번호", "06236"], ["카드 번호", "4000000000000002"], ["유효기간", "1229"], ["보안코드", "123"]]) await ph.getByLabel(l, { exact: l === "주소" }).fill(v);
    await ph.getByLabel("주소", { exact: true }).fill("서울 강남구 테헤란로 1");
    await ph.getByRole("button", { name: /결제하기/ }).click();
    await ph.getByTestId("pay-declined").waitFor({ timeout: 6000 });
    await page.evaluate(() => document.querySelector("[data-testid=pay-declined]").scrollIntoView({ block: "start" }));
  }
  if (action === "search-empty") {
    await page.getByRole("searchbox", { name: "상품 검색" }).fill("없는상품");
    await page.getByText("에 맞는 결과가 없어요").waitFor();
    await sceneTopFn(page);
  }
  if (action?.startsWith("list-") && viewport.width >= 768) await page.getByRole("radio", { name: "넓게" }).click();
  if (action === "list-error") {
    await page.getByRole("button", { name: "다시 불러오기" }).waitFor();
    await sceneTopFn(page);
  }
  if (action === "list-hidden") {
    await page.getByRole("button", { name: "다시 불러오기" }).click();
    await page.getByText("5812-1041").filter({ visible: true }).first().waitFor();
    await page.locator("[data-scene] input[type=checkbox]").filter({ visible: true }).nth(1).check();
    await page.getByRole("button", { name: "목록에서 숨기기" }).click();
    await page.getByText(/목록에서 숨겼어요/).waitFor();
    await sceneTopFn(page);
  }
  if (action === "list-picked" || action === "list-loaded") {
    await page.getByRole("button", { name: "다시 불러오기" }).click();
    await page.getByText("5812-1041").filter({ visible: true }).first().waitFor();
    if (action === "list-picked") {
      const boxes = page.locator("[data-scene] input[type=checkbox]").filter({ visible: true });
      await boxes.nth(1).check();
      await boxes.nth(3).check();
    }
    await sceneTopFn(page);
  }
  if (action === "wide-top") {
    await page.getByRole("radio", { name: "넓게" }).click();
    await sceneTopFn(page);
  }
  if (action?.startsWith("state:") || action?.startsWith("wide-state:")) {
    if (action.startsWith("wide-")) await page.getByRole("radio", { name: "넓게" }).click();
    const want = action.split(":")[1];
    const seg = page.getByRole("radio", { name: want, exact: true });
    if (await seg.isVisible()) await seg.click();
    else await page.getByRole("combobox", { name: "보여 줄 상태" }).selectOption({ label: want });
    await page.waitForTimeout(400);
    await sceneTopFn(page);
  }
  if (action === "auth-submitting") {
    await ph.getByLabel("이메일").fill("me@5812labs.com");
    await ph.getByLabel("비밀번호", { exact: true }).fill("block5812");
    await ph.getByRole("button", { name: "로그인", exact: true }).click();
    await page.waitForTimeout(150);
  }
  if (action === "checkout-processing") {
    for (const [l, v] of [["이메일", "buyer@example.com"], ["받는 분", "김하늘"], ["휴대폰", "01012345678"], ["우편번호", "06236"], ["카드 번호", "4111111111111111"], ["유효기간", "1229"], ["보안코드", "123"]]) await ph.getByLabel(l).fill(v);
    await ph.getByLabel("주소", { exact: true }).fill("서울 강남구 테헤란로 1");
    await ph.getByRole("button", { name: /결제하기/ }).click();
    await page.waitForTimeout(200);
  }
  if (action === "settings-fail") {
    const sw = ph.getByRole("switch", { name: /혜택 소식/ });
    await sw.scrollIntoViewIfNeeded();
    await sw.click();
    await ph.getByTestId("save-failed").waitFor();
    await page.evaluate(() => document.querySelector("[data-testid=save-failed]").scrollIntoView({ block: "center" }));
  }
  if (action === "settings-withdraw") {
    const b = ph.getByRole("button", { name: "회원 탈퇴" });
    await b.scrollIntoViewIfNeeded();
    await b.click();
    await page.getByRole("alertdialog").waitFor();
    await page.waitForTimeout(300);
  }
  if (action === "checkout-done") {
    for (const [l, v] of [["이메일", "buyer@example.com"], ["받는 분", "김하늘"], ["휴대폰", "01012345678"], ["우편번호", "06236"], ["카드 번호", "4111111111111111"], ["유효기간", "1229"], ["보안코드", "123"]]) await ph.getByLabel(l).fill(v);
    await ph.getByLabel("주소", { exact: true }).fill("서울 강남구 테헤란로 1");
    await ph.getByRole("button", { name: /결제하기/ }).click();
    await ph.getByRole("heading", { name: "주문을 마쳤어요" }).waitFor({ timeout: 6000 });
    await sceneTopFn(page);
  }
  if (action === "onboarding-next") {
    await ph.getByRole("button", { name: "다음" }).click();
    await sceneTopFn(page);
  }
  if (action === "combobox") {
    const input = page.getByRole("combobox", { name: "입금 은행" });
    await input.scrollIntoViewIfNeeded();
    await input.click();
    await input.fill("은행");
    await page.getByRole("option").first().waitFor();
    await page.waitForTimeout(400);
  }
  if (action === "rsheet") await page.getByRole("button", { name: "화면에 맞춰 열기" }).click();
  if (action === "menu") {
    await page.getByRole("button", { name: "프로젝트 메뉴" }).scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "프로젝트 메뉴" }).click();
    await page.getByRole("menuitem", { name: "복제" }).waitFor();
  }
  const sceneTop = () => sceneTopFn(page);
  if (action === "scene-top") await sceneTop();
  if (action === "scene-bottom") await page.evaluate(() => { const el = document.querySelector("[data-scene]"); window.scrollTo(0, el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight); });
  if (action === "scene-pay") await page.evaluate(() => document.getElementById("co-pay").scrollIntoView({ block: "start" }));
  if (action === "checkout-errors") await page.getByRole("button", { name: /결제하기/ }).click();
  if (action === "dialog") {
    await page.getByRole("button", { name: "대화상자 열기" }).click();
  }
  if (action === "sheet") {
    await page.getByRole("button", { name: "아래 시트 열기" }).click();
  }
  await page.waitForTimeout(query.includes("motion=full") ? 2200 : 700);
  const file = join(out, `${name}.png`);
  await page.screenshot({ path: file, fullPage });
  log.push(`${name}.png  ${viewport.width}×${viewport.height}${fullPage ? " 전체" : ""}  ${query}${action ? " +" + action : ""}`);
  await ctx.close();
}
await h.close();
writeFileSync(join(out, "README.md"), `# 화면 캡처\n\n생성: scripts/screenshots.mjs · 브라우저: ${executablePath}\n\n${log.map((l) => "- " + l).join("\n")}\n\n## 콘솔 오류\n\n${consoleErrors.length ? consoleErrors.map((e) => "- " + e).join("\n") : "없음"}\n`);
console.log(log.join("\n"));
console.log(consoleErrors.length ? `콘솔 오류 ${consoleErrors.length}건:\n${consoleErrors.join("\n")}` : "콘솔 오류 없음");

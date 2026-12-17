// 누르는 영역 재기: 보이는 크기와 hit-area(::before) 중 큰 쪽을 누르는 영역으로 본다.
// 글 안의 링크(문단 속 TextLink)는 WCAG 2.5.8 예외라 뺀다. 체크박스·라디오는 감싼 label 크기를 잰다.
export async function measureTargets(page, min = 44) {
  return page.evaluate((min) => {
    const sel = 'button, a[href], input:not([type=hidden]), select, textarea, [role=button], [role=tab], [role=radio], [role=checkbox], [role=switch], [role=menuitem], [role=option], summary';
    const out = [];
    for (const el of document.querySelectorAll(sel)) {
      const r0 = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none" || r0.width === 0 || r0.height === 0) continue;
      if (el.closest("[aria-hidden=true], .sr-only, [inert]")) continue;
      if (el.classList.contains("sr-only")) continue;
      // 글 안 링크는 예외
      if (el.tagName === "A" && el.closest("p, li > p, dd") && !el.className.includes("inline-flex")) continue;
      let target = el;
      if (el.tagName === "INPUT" && (el.type === "checkbox" || el.type === "radio")) target = el.closest("label") ?? el;
      if (el.tagName === "INPUT" && el.type !== "checkbox" && el.type !== "radio") target = el;
      const r = target.getBoundingClientRect();
      const before = getComputedStyle(target, "::before");
      const bw = parseFloat(before.width) || 0;
      const bh = parseFloat(before.height) || 0;
      const w = Math.max(r.width, before.position === "absolute" ? bw : 0);
      const h = Math.max(r.height, before.position === "absolute" ? bh : 0);
      if (Math.min(w, h) + 0.5 < min) {
        const name = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("name") || el.tagName).trim().replace(/\s+/g, " ").slice(0, 30);
        out.push(`${name}(${Math.round(w)}×${Math.round(h)})`);
      }
    }
    return out;
  }, min);
}

import { useState } from "react";
import { motion } from "motion/react";
import { Button, cn, useMotionTier } from "@kit/index";
import { brand, duration, easing } from "@kit/tokens/tokens";
import { Demo, Section } from "./App";

const brandNames: Record<string, string> = {
  front: "로고 정면",
  top: "로고 윗면",
  side: "로고 옆면",
  ink: "LABS 글자",
  paper: "흰 배경",
  mist: "밝은 배경",
  night: "어두운 배경",
};

const semanticGroups: { title: string; items: string[] }[] = [
  { title: "면", items: ["canvas", "surface", "surface-sunken", "surface-raised", "surface-inverse"] },
  { title: "글자", items: ["fg-heading", "fg", "fg-muted", "fg-subtle", "fg-disabled"] },
  { title: "선", items: ["border", "border-strong", "border-control", "ring"] },
  { title: "브랜드", items: ["primary", "primary-hover", "primary-soft", "face", "face-top", "accent", "link"] },
  { title: "상태", items: ["success", "warning", "danger", "info", "success-soft", "warning-soft", "danger-soft", "info-soft"] },
];

const textStyles = ["display-lg", "display-md", "headline-lg", "headline-md", "title-lg", "title-md", "title-sm", "body-lg", "body-md", "body-sm", "label-lg", "label-md", "label-sm", "caption"];

export function TokensSection() {
  return (
    <Section id="tokens" title="토큰" lead="모든 값은 tokens/source/*.json 한 벌에서 나와요. 브랜드 7색은 확정 CI 값 그대로이고, 화면 코드는 의미 토큰 이름만 써요.">
      <div className="flex flex-col gap-14">
        <Demo title="브랜드 기준색 (확정 CI)" note="tokens/source/brand.json만 바꾸면 KIT 전체가 바뀌어요">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {Object.entries(brand).map(([k, v]) => (
              <div key={k} className="overflow-hidden rounded-lg border border-border bg-surface">
                <div className="h-20" style={{ background: v }} />
                <div className="p-3">
                  <p className="text-label-md">{brandNames[k] ?? k}</p>
                  <p className="text-caption text-fg-muted nums">{v}</p>
                </div>
              </div>
            ))}
          </div>
        </Demo>

        <Demo title="의미 색 (밝음/어두움 자동)" note="위 테마 전환으로 바뀌는 모습을 볼 수 있어요. 대비 검사 결과는 tokens/dist/contrast-report.md에 있어요">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {semanticGroups.map((g) => (
              <div key={g.title}>
                <p className="mb-2 text-label-md text-fg-muted">{g.title}</p>
                <ul className="overflow-hidden rounded-lg border border-border">
                  {g.items.map((n) => (
                    <li key={n} className="flex items-center gap-3 border-b border-border bg-surface px-3 py-2 last:border-b-0">
                      <span className="size-8 shrink-0 rounded-sm ring-1 ring-border ring-inset" style={{ background: `var(--k-color-${n})` }} />
                      <code className="text-body-sm">{n}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Demo>

        <Demo title="글자 스타일" note="글꼴은 Pretendard이고, CI 전용 글꼴이 정해지면 바꿔요. text-{스타일} 하나에 크기·줄 간격·굵기·자간이 함께 들어가요">
          <ul className="flex flex-col divide-y divide-border rounded-lg border border-border bg-surface">
            {textStyles.map((s) => (
              <li key={s} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-6">
                <code className="w-28 shrink-0 text-caption text-fg-muted">{s}</code>
                <span className={`text-${s} min-w-0 truncate`}>블록처럼 쌓는 5812 화면 Aa 0123</span>
              </li>
            ))}
          </ul>
        </Demo>

        <div className="grid gap-10 lg:grid-cols-2">
          <Demo title="모서리" note="각진 CI를 따라 작게 시작해요. 바깥 그릇일수록 둥글어요">
            <div className="flex flex-wrap items-end gap-4">
              {["xs", "sm", "md", "lg", "xl", "2xl", "full"].map((r) => (
                <div key={r} className="flex flex-col items-center gap-2">
                  <span className={cn("size-14 border border-primary/40 bg-primary-soft", `rounded-${r}`)} />
                  <code className="text-caption text-fg-muted">{r}</code>
                </div>
              ))}
              <div className="flex flex-col items-center gap-2">
                <span className="size-14 bg-primary chamfer" />
                <code className="text-caption text-fg-muted">chamfer</code>
              </div>
            </div>
          </Demo>
          <Demo title="높낮이" note="블록(depth-1~4)은 흐림 없이 45도로 면을 쌓은 강조예요. 뜸(float-1~3)은 겹쳐 뜨는 층이에요">
            <div className="flex flex-wrap items-end gap-6 pt-2">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="flex flex-col items-center gap-3">
                  <span className={cn("size-14 rounded-sm bg-surface ring-1 ring-border ring-inset", `depth-${n}`)} />
                  <code className="text-caption text-fg-muted">depth-{n}</code>
                </div>
              ))}
              {[1, 2, 3].map((n) => (
                <div key={`f${n}`} className="flex flex-col items-center gap-3">
                  <span className={cn("size-14 rounded-md bg-surface-raised", `shadow-float-${n}`)} />
                  <code className="text-caption text-fg-muted">float-{n}</code>
                </div>
              ))}
            </div>
          </Demo>
        </div>

        <EasingDemo />
      </div>
    </Section>
  );
}

function EasingDemo() {
  const [on, setOn] = useState(false);
  const { tier } = useMotionTier();
  const rows: { name: keyof typeof easing; d: keyof typeof duration }[] = [
    { name: "out", d: "base" },
    { name: "in-out", d: "moderate" },
    { name: "drawer", d: "moderate" },
    { name: "standard", d: "base" },
    { name: "exit", d: "fast" },
  ];
  return (
    <Demo title="움직임 시간과 곡선" note={`눌러서 비교해 보세요. 지금 움직임 등급: ${tier}${tier !== "full" ? " (이동이 꺼져 있어 제자리에서 바뀌어요)" : ""}`}>
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-4">
            <code className="w-40 shrink-0 text-caption text-fg-muted">
              {r.name} · {duration[r.d]}ms
            </code>
            <div className="relative h-6 flex-1 rounded-xs bg-surface-sunken">
              <motion.span
                className="absolute top-0 size-6 rounded-xs bg-primary"
                animate={{ left: on ? "calc(100% - 1.5rem)" : "0%" }}
                transition={{ duration: duration[r.d] / 1000, ease: easing[r.name] }}
              />
            </div>
          </div>
        ))}
        <div>
          <Button size="sm" variant="soft" onClick={() => setOn((v) => !v)}>
            움직여 보기
          </Button>
        </div>
      </div>
    </Demo>
  );
}

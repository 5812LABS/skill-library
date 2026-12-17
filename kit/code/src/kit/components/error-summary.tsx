import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { AlertCircle } from "lucide-react";

export type FormError = { field: string; message: string };

/**
 * 오류 요약: 제출했을 때 오류가 있으면 폼 맨 위에 나타나고 초점을 받는다.
 * 항목을 누르면 그 입력칸으로 간다. 문구는 입력칸 아래 오류와 같게 쓴다(GOV.UK 오류 요약 패턴 참고).
 */
export const ErrorSummary = forwardRef<HTMLDivElement, { errors: FormError[]; title?: string }>(function ErrorSummary(
  { errors, title = "입력한 내용을 확인해 주세요" },
  outer,
) {
  const ref = useRef<HTMLDivElement>(null);
  useImperativeHandle(outer, () => ref.current!);
  useEffect(() => {
    if (errors.length) ref.current?.focus();
  }, [errors]);
  if (!errors.length) return null;
  return (
    <div ref={ref} tabIndex={-1} role="alert" aria-labelledby="k-err-title" className="rounded-lg border-2 border-danger bg-danger-soft p-4 focus-visible:outline-offset-4">
      <p id="k-err-title" className="flex items-center gap-2 text-title-sm text-fg-heading">
        <AlertCircle aria-hidden="true" className="size-5 text-danger-text" />
        {title} ({errors.length})
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-9 text-body-sm">
        {errors.map((e) => (
          <li key={e.field}>
            <a
              href={`#${e.field}`}
              onClick={(ev) => {
                ev.preventDefault();
                const el = document.getElementById(e.field) ?? document.querySelector<HTMLElement>(`[name="${e.field}"]`);
                el?.focus();
                el?.scrollIntoView({ block: "center" });
              }}
              className="text-danger-text underline underline-offset-4"
            >
              {e.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
});

import {
  forwardRef,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { AlertCircle, Check, ChevronDown, Eye, EyeOff, Search, X } from "lucide-react";
import { cn } from "../lib/cn";

/* ---------- Field: 라벨·힌트·오류를 입력칸과 이어 주는 뼈대 ---------- */
type FieldProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  children: (ids: { id: string; describedBy: string | undefined; invalid: boolean }) => ReactNode;
  className?: string;
  /** 입력칸 id. 오류 요약에서 이 id 로 이동한다. 없으면 자동으로 만든다 */
  id?: string;
};

export function Field({ label, hint, error, optional, children, className, id: given }: FieldProps) {
  const auto = useId();
  const id = given ?? auto;
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [errId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-label-md text-fg">
        {label}
        {optional && <span className="ml-1 font-normal text-fg-subtle">(선택)</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error ? (
        <p id={errId} className="flex items-start gap-1.5 text-body-sm text-danger-text">
          <AlertCircle aria-hidden="true" className="mt-[3px] size-4 shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-body-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const control =
  "w-full min-w-0 rounded-md border bg-surface text-body-md text-fg placeholder:text-fg-subtle " +
  "transition-[border-color,box-shadow] duration-fast ease-standard " +
  "focus-visible:outline-none focus-visible:border-ring focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--k-color-ring)_30%,transparent)] " +
  "disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-fg-disabled";

export const controlBorder = (invalid: boolean) => (invalid ? "border-danger" : "border-border-control");
export const controlSize = { md: "h-10 px-3", lg: "h-12 px-3.5" } as const;

/* ---------- TextField ---------- */
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  size?: keyof typeof controlSize;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, optional, size = "lg", leading, trailing, className, id: given, ...rest },
  ref,
) {
  return (
    <Field id={given ?? rest.name} label={label} hint={hint} error={error} optional={optional} className={className}>
      {({ id, describedBy, invalid }) => (
        <div className="relative flex items-center">
          {leading && <span className="pointer-events-none absolute left-3 text-fg-subtle">{leading}</span>}
          <input
            ref={ref}
            id={id}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={cn(control, controlSize[size], controlBorder(invalid), leading ? "pl-10" : undefined, trailing ? "pr-11" : undefined)}
            {...rest}
          />
          {trailing && <span className="absolute right-1.5 flex items-center">{trailing}</span>}
        </div>
      )}
    </Field>
  );
});

/* ---------- Textarea: 여러 줄. 내용에 맞춰 늘어나고(field-sizing), 글자 수 제한을 함께 보여 준다 ---------- */
export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, optional, className, id: given, maxLength, value, defaultValue, onChange, rows = 3, ...rest },
  ref,
) {
  const [count, setCount] = useState(String(value ?? defaultValue ?? "").length);
  const shown = value !== undefined ? String(value).length : count;
  const counter = maxLength ? (
    <span className="nums">
      {shown}/{maxLength}자
    </span>
  ) : null;
  return (
    <Field
      id={given ?? rest.name}
      label={label}
      error={error}
      optional={optional}
      className={className}
      hint={hint || counter ? (
        <span className="flex justify-between gap-3">
          <span>{hint}</span>
          {counter}
        </span>
      ) : undefined}
    >
      {({ id, describedBy, invalid }) => (
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            setCount(e.target.value.length);
            onChange?.(e);
          }}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={cn(control, controlBorder(invalid), "min-h-24 resize-y px-3.5 py-3 [field-sizing:content] max-h-80")}
          {...rest}
        />
      )}
    </Field>
  );
});

/* ---------- SearchField: 검색. 라벨은 화면에 숨기되 읽어 준다. 지우기 버튼 포함 ---------- */
export type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "onChange"> & {
  label: string;
  value: string;
  onValueChange: (v: string) => void;
  size?: keyof typeof controlSize;
};

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, value, onValueChange, size = "lg", className, id: given, onKeyDown, ...rest },
  ref,
) {
  const auto = useId();
  const id = given ?? auto;
  return (
    <div role="search" className={cn("relative flex items-center", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 size-5 text-fg-subtle" />
      <input
        ref={ref}
        id={id}
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.preventDefault();
            onValueChange("");
          }
          onKeyDown?.(e);
        }}
        className={cn(control, controlSize[size], "border-border-control pl-10 pr-11 [&::-webkit-search-cancel-button]:appearance-none")}
        {...rest}
      />
      {value && (
        <button
          type="button"
          onClick={() => onValueChange("")}
          aria-label="검색어 지우기"
          className="hit-area absolute right-1.5 inline-flex size-9 items-center justify-center rounded-sm text-fg-muted state-layer"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      )}
    </div>
  );
});

/* ---------- PasswordField: 보기 토글 포함 ---------- */
export const PasswordField = forwardRef<HTMLInputElement, Omit<TextFieldProps, "type" | "trailing">>(function PasswordField(props, ref) {
  const [shown, setShown] = useState(false);
  return (
    <TextField
      ref={ref}
      type={shown ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      {...props}
      trailing={
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-pressed={shown}
          aria-label={shown ? "비밀번호 숨기기" : "비밀번호 보기"}
          className="hit-area inline-flex size-9 items-center justify-center rounded-sm text-fg-muted state-layer"
        >
          {shown ? <EyeOff aria-hidden="true" className="size-5" /> : <Eye aria-hidden="true" className="size-5" />}
        </button>
      }
    />
  );
});

/* ---------- Select (브라우저 기본 선택 상자에 KIT 모양) ---------- */
export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  size?: keyof typeof controlSize;
};
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, optional, size = "lg", className, children, id: given, ...rest },
  ref,
) {
  return (
    <Field id={given ?? rest.name} label={label} hint={hint} error={error} optional={optional} className={className}>
      {({ id, describedBy, invalid }) => (
        <div className="relative">
          <select
            ref={ref}
            id={id}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={cn(control, controlSize[size], controlBorder(invalid), "appearance-none pr-10")}
            {...rest}
          >
            {children}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-fg-muted" />
        </div>
      )}
    </Field>
  );
});

/* ---------- Checkbox ---------- */
export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  description?: ReactNode;
};
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, description, className, id, ...rest }, ref) {
  const auto = useId();
  const cid = id ?? auto;
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <span className="relative mt-0.5 inline-flex size-5 shrink-0">
        <input
          ref={ref}
          id={cid}
          type="checkbox"
          aria-describedby={description ? `${cid}-d` : undefined}
          className={cn(
            "peer size-5 cursor-pointer appearance-none rounded-sm border border-border-control bg-surface hit-area",
            "transition-colors duration-fast checked:border-primary checked:bg-primary",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
          )}
          {...rest}
        />
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="pointer-events-none absolute inset-0 m-auto size-3.5 scale-75 text-primary-fg opacity-0 transition-[opacity,transform] duration-fast ease-out peer-checked:scale-100 peer-checked:opacity-100 calm:scale-100"
        />
      </span>
      <span className="flex flex-col">
        <label htmlFor={cid} className="cursor-pointer text-body-md text-fg">
          {label}
        </label>
        {description && (
          <span id={`${cid}-d`} className="text-body-sm text-fg-muted">
            {description}
          </span>
        )}
      </span>
    </div>
  );
});

/* ---------- Switch: 즉시 적용되는 켜고 끄기(설정) ---------- */
export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: ReactNode; description?: ReactNode };
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, description, className, id, ...rest }, ref) {
  const auto = useId();
  const sid = id ?? auto;
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <span className="flex min-w-0 flex-col">
        <label htmlFor={sid} className="cursor-pointer text-body-md text-fg">
          {label}
        </label>
        {description && (
          <span id={`${sid}-d`} className="text-body-sm text-fg-muted">
            {description}
          </span>
        )}
      </span>
      {/* 누르는 영역: 보이는 막대는 48×28, 감싼 label 이 44px 높이까지 받는다 */}
      <label htmlFor={sid} className="hit-area relative inline-flex h-7 w-12 shrink-0">
        <input
          ref={ref}
          id={sid}
          type="checkbox"
          role="switch"
          aria-describedby={description ? `${sid}-d` : undefined}
          className={cn(
            "peer absolute inset-0 cursor-pointer appearance-none rounded-full bg-gray-300 transition-colors duration-fast dark:bg-gray-700",
            "checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
          )}
          {...rest}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0.5 top-0.5 size-6 rounded-full bg-gray-0 shadow-float-1 transition-transform duration-base ease-out peer-checked:translate-x-5 dark:peer-checked:bg-indigo-950"
        />
      </label>
    </div>
  );
});

/* ---------- RadioGroup: 카드형 선택지(결제 수단, 요금제) ---------- */
export type RadioOption = { value: string; label: ReactNode; description?: ReactNode; aside?: ReactNode; disabled?: boolean };
export function RadioCards({
  legend,
  name,
  options,
  value,
  onChange,
  className,
}: {
  legend: ReactNode;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      <legend className="mb-1.5 text-label-md text-fg">{legend}</legend>
      {options.map((o) => {
        const checked = o.value === value;
        return (
          <label
            key={o.value}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-lg border bg-surface p-4 transition-[border-color,box-shadow,background-color] duration-fast",
              checked ? "border-primary bg-primary-soft/40 depth-1" : "border-border hover:border-border-strong",
              o.disabled && "cursor-not-allowed opacity-50",
              "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={checked}
              disabled={o.disabled}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-fast",
                checked ? "border-primary" : "border-border-control",
              )}
            >
              <span className={cn("size-2.5 rounded-full bg-primary transition-transform duration-fast ease-out", checked ? "scale-100" : "scale-0")} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-title-sm text-fg">{o.label}</span>
              {o.description && <span className="block text-body-sm text-fg-muted">{o.description}</span>}
            </span>
            {o.aside}
          </label>
        );
      })}
    </fieldset>
  );
}

/* ---------- OtpField: 한 칸짜리 입력에 칸 모양만 그린다(붙여넣기·자동 채움이 그대로 동작) ---------- */
export function OtpField({
  label,
  length = 6,
  value,
  onChange,
  error,
  hint,
}: {
  label: ReactNode;
  length?: number;
  value: string;
  onChange: (v: string) => void;
  error?: ReactNode;
  hint?: ReactNode;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  return (
    <Field label={label} hint={hint} error={error}>
      {({ id, describedBy, invalid }) => (
        <div className="relative" onClick={() => ref.current?.focus()}>
          <input
            ref={ref}
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, length))}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d*"
            maxLength={length}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className="absolute inset-0 h-full w-full cursor-text opacity-0"
          />
          <div aria-hidden="true" className="flex gap-2">
            {Array.from({ length }, (_, i) => {
              const active = focused && (i === value.length || (i === length - 1 && value.length === length));
              return (
                <span
                  key={i}
                  className={cn(
                    "grid h-14 flex-1 place-items-center rounded-md border bg-surface text-headline-md nums text-fg-heading transition-[border-color,box-shadow] duration-fast",
                    invalid ? "border-danger" : active ? "border-ring shadow-[0_0_0_3px_color-mix(in_oklab,var(--k-color-ring)_30%,transparent)]" : "border-border-control",
                  )}
                >
                  {value[i] ?? (active ? <span className="h-6 w-0.5 animate-[k-breathe_1000ms_steps(2)_infinite] bg-fg" /> : "")}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </Field>
  );
}

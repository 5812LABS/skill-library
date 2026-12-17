import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { Spinner } from "./feedback";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

const base =
  "inline-flex items-center justify-center gap-2 select-none whitespace-nowrap rounded-md font-semibold " +
  "transition-[background-color,color,box-shadow,transform] duration-micro ease-out " +
  "disabled:cursor-not-allowed aria-disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const variants: Record<ButtonVariant, string> = {
  // 주요 행동: CI 로고 정면 + 옆면(블록 높이). 화면에 하나만
  primary:
    "bg-primary text-primary-fg depth-2 depth-press hover:bg-primary-hover active:bg-primary-pressed " +
    "disabled:bg-gray-300 disabled:text-gray-600 disabled:shadow-none dark:disabled:bg-gray-800 dark:disabled:text-gray-500",
  secondary:
    "bg-surface text-fg border border-border-control state-layer " +
    "disabled:text-fg-disabled disabled:border-border",
  soft: "bg-primary-soft text-primary-soft-fg state-layer disabled:opacity-50",
  ghost: "bg-transparent text-fg state-layer disabled:text-fg-disabled",
  danger: "bg-danger text-danger-fg state-layer disabled:opacity-50",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-label-md hit-area",
  md: "h-10 px-4 text-label-md hit-area",
  lg: "h-12 px-5 text-label-lg",
  xl: "h-14 px-6 text-label-lg",
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 진행 중: 글자를 유지한 채 스피너를 보이고 다시 누르지 못하게 한다 */
  loading?: boolean;
  /** 진행 중일 때 스크린 리더에 읽힐 말 */
  loadingLabel?: string;
  /** 진행 중일 때 버튼에 보일 글자("로그인하는 중"). 없으면 원래 글자를 유지한다 */
  loadingText?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  block?: boolean;
};

/** 클래스만 필요할 때(링크를 버튼 모양으로): <a className={buttonClasses({ variant: "secondary" })}> */
export function buttonClasses({ variant = "primary", size = "md", block }: Pick<ButtonProps, "variant" | "size" | "block"> = {}) {
  return cn(base, variants[variant], sizes[size], block && "w-full");
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading, loadingLabel = "처리 중", loadingText, leading, trailing, block, className, children, disabled, onClick, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      // 진행 중에는 disabled 대신 aria-disabled: 초점이 사라지지 않게
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      className={cn(buttonClasses({ variant, size, block }), loading && "cursor-progress", className)}
      {...rest}
    >
      {loading ? <Spinner size={size === "sm" ? 14 : 16} label={loadingLabel} /> : leading}
      <span className={cn("inline-flex items-center", loading && "opacity-90")}>{loading && loadingText ? loadingText : children}</span>
      {!loading && trailing}
    </button>
  );
});

export type IconButtonProps = Omit<ButtonProps, "leading" | "trailing" | "children" | "block"> & {
  /** 아이콘만 있는 버튼은 이름이 꼭 필요하다 */
  label: string;
  icon: ReactNode;
};

const iconSizes: Record<ButtonSize, string> = { sm: "size-8 hit-area", md: "size-10 hit-area", lg: "size-12", xl: "size-14" };

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, variant = "ghost", size = "md", className, loading, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      aria-busy={loading || undefined}
      className={cn(base, variants[variant], iconSizes[size], "px-0 rounded-md", className)}
      {...rest}
    >
      {loading ? <Spinner size={16} label="처리 중" /> : icon}
    </button>
  );
});

/** 클래스 이름 잇기. 거짓 값은 건너뛴다. (tailwind-merge 를 쓰지 않는 이유: SYSTEM.md 6장) */
export function cn(...parts: Array<string | false | null | undefined | 0>): string {
  return parts.filter(Boolean).join(" ");
}

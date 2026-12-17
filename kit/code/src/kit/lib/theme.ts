import { useSyncExternalStore } from "react";

/**
 * 화면 테마: system | light | dark. 앱 전체가 하나의 값을 공유한다(어느 화면에서 바꿔도 모두 같이 바뀜).
 * <html data-theme> 를 바꾸고 localStorage("k-theme") 에 기억한다. system 이면 data-theme 을 지워 OS 설정을 따른다.
 * 첫 그림 전 깜박임을 막는 짧은 스크립트는 index.html 에 있다.
 */
export type Theme = "system" | "light" | "dark";
const KEY = "k-theme";
const listeners = new Set<() => void>();

function read(): Theme {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}
let current: Theme = typeof window === "undefined" ? "system" : read();

export function setTheme(next: Theme) {
  current = next;
  const root = document.documentElement;
  try {
    if (next === "system") {
      delete root.dataset.theme;
      localStorage.removeItem(KEY);
    } else {
      root.dataset.theme = next;
      localStorage.setItem(KEY, next);
    }
  } catch {
    /* 저장 불가 환경은 무시 */
  }
  listeners.forEach((l) => l());
}

export function useTheme() {
  const theme = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => "system" as Theme,
  );
  return [theme, setTheme] as const;
}

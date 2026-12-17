// 생성물: tokens/build.mjs. 직접 고치지 않는다.
/** 시간(ms) */
export const duration = {
  "instant": 0,
  "micro": 100,
  "fast": 160,
  "base": 220,
  "moderate": 300,
  "slow": 420,
  "scenic": 700
} as const;
/** 시간(초): Motion 의 transition.duration 용 */
export const durationS = {
  "instant": 0,
  "micro": 0.1,
  "fast": 0.16,
  "base": 0.22,
  "moderate": 0.3,
  "slow": 0.42,
  "scenic": 0.7
} as const;
/** 가속 곡선: Motion 은 배열, GSAP/CSS 는 css 문자열 */
export const easing = {
  "out": [
    0.23,
    1,
    0.32,
    1
  ],
  "in-out": [
    0.77,
    0,
    0.175,
    1
  ],
  "drawer": [
    0.32,
    0.72,
    0,
    1
  ],
  "standard": [
    0.2,
    0,
    0,
    1
  ],
  "exit": [
    0.4,
    0,
    0.6,
    1
  ],
  "linear": [
    0,
    0,
    1,
    1
  ]
} as const;
export const easingCss = {
  "out": "cubic-bezier(0.23, 1, 0.32, 1)",
  "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
  "drawer": "cubic-bezier(0.32, 0.72, 0, 1)",
  "standard": "cubic-bezier(0.2, 0, 0, 1)",
  "exit": "cubic-bezier(0.4, 0, 0.6, 1)",
  "linear": "cubic-bezier(0, 0, 1, 1)"
} as const;
/** 차례 등장 간격(초) */
export const stagger = {
  "word": 0.05,
  "list": 0.04
} as const;
/** 스프링: Motion transition 에 그대로 펼쳐 쓴다 ({ type: "spring", ...spring.snappy }) */
export const spring = {
  "press": {
    "visualDuration": 0.15,
    "bounce": 0
  },
  "snappy": {
    "visualDuration": 0.25,
    "bounce": 0.1
  },
  "smooth": {
    "visualDuration": 0.4,
    "bounce": 0
  },
  "sheet": {
    "visualDuration": 0.35,
    "bounce": 0.05
  },
  "playful": {
    "visualDuration": 0.5,
    "bounce": 0.3
  }
} as const;
export const breakpoint = {
  "xs": "22.5rem",
  "sm": "40rem",
  "md": "48rem",
  "lg": "64rem",
  "xl": "80rem",
  "2xl": "96rem"
} as const;
export const zIndex = {
  "base": 0,
  "raised": 10,
  "sticky": 100,
  "header": 200,
  "overlay": 300,
  "modal": 400,
  "popover": 500,
  "toast": 600,
  "tooltip": 700
} as const;
export const brand = {
  "front": "#13236B",
  "top": "#DFDFFF",
  "side": "#BABBFF",
  "ink": "#00105B",
  "paper": "#FFFFFF",
  "mist": "#F3F2FA",
  "night": "#0D1240"
} as const;

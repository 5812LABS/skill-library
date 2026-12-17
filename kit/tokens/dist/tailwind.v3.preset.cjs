// 생성물: tokens/build.mjs. Tailwind v3 프리셋. tokens.css 를 전역 CSS 로 먼저 불러온 뒤
// tailwind.config.js 에서 presets: [require("./tailwind.v3.preset.cjs")] 로 쓴다.
// KIT 의 depth-*, hit-area, pb-safe 같은 유틸리티와 dark/calm 변형은 v4 용 kit.css 에만 있다(v3 에서는 직접 옮겨야 함).
module.exports = {
  "darkMode": [
    "variant",
    [
      "&:where([data-theme=\"dark\"], [data-theme=\"dark\"] *)",
      "@media (prefers-color-scheme: dark) { &:where(:root:not([data-theme]), :root:not([data-theme]) *) }"
    ]
  ],
  "theme": {
    "colors": {
      "transparent": "transparent",
      "current": "currentColor",
      "indigo": {
        "50": "color-mix(in srgb, var(--k-color-indigo-50) calc(<alpha-value> * 100%), transparent)",
        "100": "color-mix(in srgb, var(--k-color-indigo-100) calc(<alpha-value> * 100%), transparent)",
        "200": "color-mix(in srgb, var(--k-color-indigo-200) calc(<alpha-value> * 100%), transparent)",
        "300": "color-mix(in srgb, var(--k-color-indigo-300) calc(<alpha-value> * 100%), transparent)",
        "400": "color-mix(in srgb, var(--k-color-indigo-400) calc(<alpha-value> * 100%), transparent)",
        "500": "color-mix(in srgb, var(--k-color-indigo-500) calc(<alpha-value> * 100%), transparent)",
        "600": "color-mix(in srgb, var(--k-color-indigo-600) calc(<alpha-value> * 100%), transparent)",
        "700": "color-mix(in srgb, var(--k-color-indigo-700) calc(<alpha-value> * 100%), transparent)",
        "800": "color-mix(in srgb, var(--k-color-indigo-800) calc(<alpha-value> * 100%), transparent)",
        "900": "color-mix(in srgb, var(--k-color-indigo-900) calc(<alpha-value> * 100%), transparent)",
        "950": "color-mix(in srgb, var(--k-color-indigo-950) calc(<alpha-value> * 100%), transparent)"
      },
      "gray": {
        "0": "color-mix(in srgb, var(--k-color-gray-0) calc(<alpha-value> * 100%), transparent)",
        "25": "color-mix(in srgb, var(--k-color-gray-25) calc(<alpha-value> * 100%), transparent)",
        "50": "color-mix(in srgb, var(--k-color-gray-50) calc(<alpha-value> * 100%), transparent)",
        "100": "color-mix(in srgb, var(--k-color-gray-100) calc(<alpha-value> * 100%), transparent)",
        "200": "color-mix(in srgb, var(--k-color-gray-200) calc(<alpha-value> * 100%), transparent)",
        "300": "color-mix(in srgb, var(--k-color-gray-300) calc(<alpha-value> * 100%), transparent)",
        "400": "color-mix(in srgb, var(--k-color-gray-400) calc(<alpha-value> * 100%), transparent)",
        "500": "color-mix(in srgb, var(--k-color-gray-500) calc(<alpha-value> * 100%), transparent)",
        "600": "color-mix(in srgb, var(--k-color-gray-600) calc(<alpha-value> * 100%), transparent)",
        "700": "color-mix(in srgb, var(--k-color-gray-700) calc(<alpha-value> * 100%), transparent)",
        "800": "color-mix(in srgb, var(--k-color-gray-800) calc(<alpha-value> * 100%), transparent)",
        "850": "color-mix(in srgb, var(--k-color-gray-850) calc(<alpha-value> * 100%), transparent)",
        "900": "color-mix(in srgb, var(--k-color-gray-900) calc(<alpha-value> * 100%), transparent)",
        "925": "color-mix(in srgb, var(--k-color-gray-925) calc(<alpha-value> * 100%), transparent)",
        "950": "color-mix(in srgb, var(--k-color-gray-950) calc(<alpha-value> * 100%), transparent)"
      },
      "green": {
        "50": "color-mix(in srgb, var(--k-color-green-50) calc(<alpha-value> * 100%), transparent)",
        "200": "color-mix(in srgb, var(--k-color-green-200) calc(<alpha-value> * 100%), transparent)",
        "400": "color-mix(in srgb, var(--k-color-green-400) calc(<alpha-value> * 100%), transparent)",
        "600": "color-mix(in srgb, var(--k-color-green-600) calc(<alpha-value> * 100%), transparent)",
        "800": "color-mix(in srgb, var(--k-color-green-800) calc(<alpha-value> * 100%), transparent)"
      },
      "amber": {
        "50": "color-mix(in srgb, var(--k-color-amber-50) calc(<alpha-value> * 100%), transparent)",
        "200": "color-mix(in srgb, var(--k-color-amber-200) calc(<alpha-value> * 100%), transparent)",
        "400": "color-mix(in srgb, var(--k-color-amber-400) calc(<alpha-value> * 100%), transparent)",
        "600": "color-mix(in srgb, var(--k-color-amber-600) calc(<alpha-value> * 100%), transparent)",
        "800": "color-mix(in srgb, var(--k-color-amber-800) calc(<alpha-value> * 100%), transparent)"
      },
      "red": {
        "50": "color-mix(in srgb, var(--k-color-red-50) calc(<alpha-value> * 100%), transparent)",
        "200": "color-mix(in srgb, var(--k-color-red-200) calc(<alpha-value> * 100%), transparent)",
        "400": "color-mix(in srgb, var(--k-color-red-400) calc(<alpha-value> * 100%), transparent)",
        "600": "color-mix(in srgb, var(--k-color-red-600) calc(<alpha-value> * 100%), transparent)",
        "800": "color-mix(in srgb, var(--k-color-red-800) calc(<alpha-value> * 100%), transparent)"
      },
      "canvas": "color-mix(in srgb, var(--k-color-canvas) calc(<alpha-value> * 100%), transparent)",
      "surface": "color-mix(in srgb, var(--k-color-surface) calc(<alpha-value> * 100%), transparent)",
      "surface-sunken": "color-mix(in srgb, var(--k-color-surface-sunken) calc(<alpha-value> * 100%), transparent)",
      "surface-raised": "color-mix(in srgb, var(--k-color-surface-raised) calc(<alpha-value> * 100%), transparent)",
      "surface-inverse": "color-mix(in srgb, var(--k-color-surface-inverse) calc(<alpha-value> * 100%), transparent)",
      "fg": "color-mix(in srgb, var(--k-color-fg) calc(<alpha-value> * 100%), transparent)",
      "fg-heading": "color-mix(in srgb, var(--k-color-fg-heading) calc(<alpha-value> * 100%), transparent)",
      "fg-muted": "color-mix(in srgb, var(--k-color-fg-muted) calc(<alpha-value> * 100%), transparent)",
      "fg-subtle": "color-mix(in srgb, var(--k-color-fg-subtle) calc(<alpha-value> * 100%), transparent)",
      "fg-disabled": "color-mix(in srgb, var(--k-color-fg-disabled) calc(<alpha-value> * 100%), transparent)",
      "fg-inverse": "color-mix(in srgb, var(--k-color-fg-inverse) calc(<alpha-value> * 100%), transparent)",
      "border": "color-mix(in srgb, var(--k-color-border) calc(<alpha-value> * 100%), transparent)",
      "border-strong": "color-mix(in srgb, var(--k-color-border-strong) calc(<alpha-value> * 100%), transparent)",
      "border-control": "color-mix(in srgb, var(--k-color-border-control) calc(<alpha-value> * 100%), transparent)",
      "primary": "color-mix(in srgb, var(--k-color-primary) calc(<alpha-value> * 100%), transparent)",
      "primary-hover": "color-mix(in srgb, var(--k-color-primary-hover) calc(<alpha-value> * 100%), transparent)",
      "primary-pressed": "color-mix(in srgb, var(--k-color-primary-pressed) calc(<alpha-value> * 100%), transparent)",
      "primary-fg": "color-mix(in srgb, var(--k-color-primary-fg) calc(<alpha-value> * 100%), transparent)",
      "primary-soft": "color-mix(in srgb, var(--k-color-primary-soft) calc(<alpha-value> * 100%), transparent)",
      "primary-soft-fg": "color-mix(in srgb, var(--k-color-primary-soft-fg) calc(<alpha-value> * 100%), transparent)",
      "face": "color-mix(in srgb, var(--k-color-face) calc(<alpha-value> * 100%), transparent)",
      "face-top": "color-mix(in srgb, var(--k-color-face-top) calc(<alpha-value> * 100%), transparent)",
      "accent": "color-mix(in srgb, var(--k-color-accent) calc(<alpha-value> * 100%), transparent)",
      "accent-fg": "color-mix(in srgb, var(--k-color-accent-fg) calc(<alpha-value> * 100%), transparent)",
      "link": "color-mix(in srgb, var(--k-color-link) calc(<alpha-value> * 100%), transparent)",
      "ring": "color-mix(in srgb, var(--k-color-ring) calc(<alpha-value> * 100%), transparent)",
      "selection": "color-mix(in srgb, var(--k-color-selection) calc(<alpha-value> * 100%), transparent)",
      "scrim": "color-mix(in srgb, var(--k-color-scrim) calc(<alpha-value> * 100%), transparent)",
      "hover-layer": "color-mix(in srgb, var(--k-color-hover-layer) calc(<alpha-value> * 100%), transparent)",
      "pressed-layer": "color-mix(in srgb, var(--k-color-pressed-layer) calc(<alpha-value> * 100%), transparent)",
      "success": "color-mix(in srgb, var(--k-color-success) calc(<alpha-value> * 100%), transparent)",
      "success-fg": "color-mix(in srgb, var(--k-color-success-fg) calc(<alpha-value> * 100%), transparent)",
      "success-soft": "color-mix(in srgb, var(--k-color-success-soft) calc(<alpha-value> * 100%), transparent)",
      "success-text": "color-mix(in srgb, var(--k-color-success-text) calc(<alpha-value> * 100%), transparent)",
      "warning": "color-mix(in srgb, var(--k-color-warning) calc(<alpha-value> * 100%), transparent)",
      "warning-fg": "color-mix(in srgb, var(--k-color-warning-fg) calc(<alpha-value> * 100%), transparent)",
      "warning-soft": "color-mix(in srgb, var(--k-color-warning-soft) calc(<alpha-value> * 100%), transparent)",
      "warning-text": "color-mix(in srgb, var(--k-color-warning-text) calc(<alpha-value> * 100%), transparent)",
      "danger": "color-mix(in srgb, var(--k-color-danger) calc(<alpha-value> * 100%), transparent)",
      "danger-fg": "color-mix(in srgb, var(--k-color-danger-fg) calc(<alpha-value> * 100%), transparent)",
      "danger-soft": "color-mix(in srgb, var(--k-color-danger-soft) calc(<alpha-value> * 100%), transparent)",
      "danger-text": "color-mix(in srgb, var(--k-color-danger-text) calc(<alpha-value> * 100%), transparent)",
      "info": "color-mix(in srgb, var(--k-color-info) calc(<alpha-value> * 100%), transparent)",
      "info-fg": "color-mix(in srgb, var(--k-color-info-fg) calc(<alpha-value> * 100%), transparent)",
      "info-soft": "color-mix(in srgb, var(--k-color-info-soft) calc(<alpha-value> * 100%), transparent)",
      "info-text": "color-mix(in srgb, var(--k-color-info-text) calc(<alpha-value> * 100%), transparent)"
    },
    "fontFamily": {
      "sans": "var(--k-font-family-sans)",
      "mono": "var(--k-font-family-mono)"
    },
    "borderRadius": {
      "none": "var(--k-radius-none)",
      "xs": "var(--k-radius-xs)",
      "sm": "var(--k-radius-sm)",
      "md": "var(--k-radius-md)",
      "lg": "var(--k-radius-lg)",
      "xl": "var(--k-radius-xl)",
      "2xl": "var(--k-radius-2xl)",
      "full": "var(--k-radius-full)"
    },
    "boxShadow": {
      "float-1": "var(--k-shadow-float-1)",
      "float-2": "var(--k-shadow-float-2)",
      "float-3": "var(--k-shadow-float-3)",
      "depth-1": "var(--k-depth-shadow-1)",
      "depth-2": "var(--k-depth-shadow-2)",
      "depth-3": "var(--k-depth-shadow-3)",
      "depth-4": "var(--k-depth-shadow-4)",
      "none": "none"
    },
    "fontSize": {
      "display-lg": [
        "var(--k-text-display-lg)",
        {
          "lineHeight": "var(--k-text-display-lg-lh)",
          "fontWeight": "var(--k-text-display-lg-fw)",
          "letterSpacing": "var(--k-text-display-lg-ls)"
        }
      ],
      "display-md": [
        "var(--k-text-display-md)",
        {
          "lineHeight": "var(--k-text-display-md-lh)",
          "fontWeight": "var(--k-text-display-md-fw)",
          "letterSpacing": "var(--k-text-display-md-ls)"
        }
      ],
      "headline-lg": [
        "var(--k-text-headline-lg)",
        {
          "lineHeight": "var(--k-text-headline-lg-lh)",
          "fontWeight": "var(--k-text-headline-lg-fw)",
          "letterSpacing": "var(--k-text-headline-lg-ls)"
        }
      ],
      "headline-md": [
        "var(--k-text-headline-md)",
        {
          "lineHeight": "var(--k-text-headline-md-lh)",
          "fontWeight": "var(--k-text-headline-md-fw)",
          "letterSpacing": "var(--k-text-headline-md-ls)"
        }
      ],
      "title-lg": [
        "var(--k-text-title-lg)",
        {
          "lineHeight": "var(--k-text-title-lg-lh)",
          "fontWeight": "var(--k-text-title-lg-fw)",
          "letterSpacing": "var(--k-text-title-lg-ls)"
        }
      ],
      "title-md": [
        "var(--k-text-title-md)",
        {
          "lineHeight": "var(--k-text-title-md-lh)",
          "fontWeight": "var(--k-text-title-md-fw)",
          "letterSpacing": "var(--k-text-title-md-ls)"
        }
      ],
      "title-sm": [
        "var(--k-text-title-sm)",
        {
          "lineHeight": "var(--k-text-title-sm-lh)",
          "fontWeight": "var(--k-text-title-sm-fw)",
          "letterSpacing": "var(--k-text-title-sm-ls)"
        }
      ],
      "body-lg": [
        "var(--k-text-body-lg)",
        {
          "lineHeight": "var(--k-text-body-lg-lh)",
          "fontWeight": "var(--k-text-body-lg-fw)",
          "letterSpacing": "var(--k-text-body-lg-ls)"
        }
      ],
      "body-md": [
        "var(--k-text-body-md)",
        {
          "lineHeight": "var(--k-text-body-md-lh)",
          "fontWeight": "var(--k-text-body-md-fw)",
          "letterSpacing": "var(--k-text-body-md-ls)"
        }
      ],
      "body-sm": [
        "var(--k-text-body-sm)",
        {
          "lineHeight": "var(--k-text-body-sm-lh)",
          "fontWeight": "var(--k-text-body-sm-fw)",
          "letterSpacing": "var(--k-text-body-sm-ls)"
        }
      ],
      "label-lg": [
        "var(--k-text-label-lg)",
        {
          "lineHeight": "var(--k-text-label-lg-lh)",
          "fontWeight": "var(--k-text-label-lg-fw)",
          "letterSpacing": "var(--k-text-label-lg-ls)"
        }
      ],
      "label-md": [
        "var(--k-text-label-md)",
        {
          "lineHeight": "var(--k-text-label-md-lh)",
          "fontWeight": "var(--k-text-label-md-fw)",
          "letterSpacing": "var(--k-text-label-md-ls)"
        }
      ],
      "label-sm": [
        "var(--k-text-label-sm)",
        {
          "lineHeight": "var(--k-text-label-sm-lh)",
          "fontWeight": "var(--k-text-label-sm-fw)",
          "letterSpacing": "var(--k-text-label-sm-ls)"
        }
      ],
      "caption": [
        "var(--k-text-caption)",
        {
          "lineHeight": "var(--k-text-caption-lh)",
          "fontWeight": "var(--k-text-caption-fw)",
          "letterSpacing": "var(--k-text-caption-ls)"
        }
      ]
    },
    "screens": {
      "xs": "22.5rem",
      "sm": "40rem",
      "md": "48rem",
      "lg": "64rem",
      "xl": "80rem",
      "2xl": "96rem"
    },
    "extend": {
      "transitionDuration": {
        "instant": "0ms",
        "micro": "100ms",
        "fast": "160ms",
        "base": "220ms",
        "moderate": "300ms",
        "slow": "420ms",
        "scenic": "700ms"
      },
      "transitionTimingFunction": {
        "out": "var(--k-easing-out)",
        "in-out": "var(--k-easing-in-out)",
        "drawer": "var(--k-easing-drawer)",
        "standard": "var(--k-easing-standard)",
        "exit": "var(--k-easing-exit)",
        "linear": "var(--k-easing-linear)"
      },
      "zIndex": {
        "base": "0",
        "raised": "10",
        "sticky": "100",
        "header": "200",
        "overlay": "300",
        "modal": "400",
        "popover": "500",
        "toast": "600",
        "tooltip": "700"
      }
    }
  }
};

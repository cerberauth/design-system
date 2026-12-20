# @cerberauth/tokens

## 0.5.0

### Minor Changes

- bb832a8: Neutral theme and brand assets: white and light grey surfaces in light mode, neutral near-black in dark mode with a lighter primary blue, tighter radii (6/8/12/16px), neutral shadows, bold capped at semibold, heading tracking and balanced wraps, a visible focus ring, and the CerberAuth logo exported as `@cerberauth/tokens/logo.svg` and `@cerberauth/tokens/logo-mono.svg`. The default Button drops the hover glow and uses a light fill in dark mode.

## 0.4.1

### Patch Changes

- 9160e07: Only underline plain text links on hover. The global `a:hover` rule underlined every anchor, including links styled as buttons, cards or navigation items. The underline now applies only to anchors without a `class` attribute.

## 0.4.0

### Minor Changes

- c9cbcf5: Adopt the new theme: rounder radii, brand-tinted soft shadows, cool neutral surfaces, Plus Jakarta Sans and JetBrains Mono fonts and tighter letter spacing, keeping the blue and amber brand colors

## 0.3.1

### Patch Changes

- d7f2dba: remove next-theme

## 0.3.0

### Minor Changes

- 3693dfe: Add `warning` semantic color token (`--token-warning`, `-fg`, `-fixed`, `-fixed-fg`, light + dark) alongside the existing primary/secondary/destructive/success/accent tokens, plus a matching `warning` variant on `Alert` and `Badge`.

## 0.2.0

### Minor Changes

- 0736fc3: Add success color tokens, shadow scale, and additional typography tokens (tracking-tight/wide, font-weight-medium/bold, line-height-snug/relaxed, font-size-xs/xl/2xl aliases). Also add box-sizing reset and link styles to base resets.

### Patch Changes

- b771592: Components fixes after storybook tests

## 0.1.1

### Patch Changes

- aa947ec: fix npm registry release

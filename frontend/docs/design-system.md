---
name: "MASAR Design System"
description: "Modern, minimal, and bilingual (Arabic RTL / English LTR) responsive web design system for the MASAR university bus ticket booking and management platform."
---

## Overview

MASAR (مسار) is a university bus ticket booking and management web platform. The design system combines clean **Corporate Modern** structure with crisp geometric clarity so students can sign in, browse campus bus routes, book tickets, and manage their commutes across desktop, tablet, and mobile viewports.

- **Brand Personality:** Reliable, structured, modern, and student-friendly.
- **Theme Polarity:** Bright, airy light-first surfaces (`#F4F7FE` soft ice-blue canvas with `#FFFFFF` elevated cards) anchored by Deep Navy (`#0B2559`) and Vibrant Electric Blue (`#0066FF` / `#0052CC`).
- **Bilingual & Bidirectional:** Designed from the ground up for seamless **Arabic (`dir="rtl"`)** and **English (`dir="ltr"`)** layouts using **Tajawal** and **Inter** respectively, with logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) so navigation, forms, and directional icons mirror cleanly.
- **Logo Integrity:** Always use the official MASAR Concept B logo mark (geometric `M` + dashed road path + destination pin) from the approved branding reference without altering its proportions, geometry, or colors.

## Colors

The palette is derived directly from the approved MASAR visual identity (`deep-navy`, `electric-blue`, `soft-ice`) alongside accessible light and dark semantic roles.

- **Deep Navy (`#0B2559`):** Primary brand anchor for headlines, primary pill buttons, and the MASAR wordmark.
- **Electric Blue (`#0066FF` / `#0052CC`):** Secondary brand accent for interactive highlights, links, focus rings, and secondary outlines (`#0052CC` used where WCAG AA 4.5:1 contrast with white text is required).
- **Soft Ice (`#F4F7FE`):** Primary application canvas background, keeping cards and inputs crisp and readable.

```yaml
colors:
  deep-navy: "#0B2559"
  electric-blue: "#0066FF"
  soft-ice: "#F4F7FE"
  light:
    primary: "#0B2559"
    on-primary: "#FFFFFF"
    primary-container: "#EBF2FF"
    on-primary-container: "#061A40"
    secondary: "#0052CC"
    on-secondary: "#FFFFFF"
    secondary-container: "#E8F0FE"
    on-secondary-container: "#002B75"
    tertiary: "#1D4ED8"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#EFF6FF"
    on-tertiary-container: "#1E3A8A"
    accent-container: "#FEF3C7"
    on-accent-container: "#78350F"
    background: "#F4F7FE"
    on-background: "#0B1528"
    surface: "#FFFFFF"
    on-surface: "#0B1528"
    surface-variant: "#EDF2FC"
    on-surface-variant: "#42526E"
    surface-container: "#E6ECF8"
    outline: "#6B7C93"
    outline-variant: "#D5E0F2"
    success: "#006E2D"
    on-success: "#FFFFFF"
    success-container: "#C5FFC8"
    on-success-container: "#002109"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFEDEA"
    on-error-container: "#410002"
    pending-container: "#DBEAFE"
    on-pending-container: "#0B2559"
  dark:
    primary: "#93C5FD"
    on-primary: "#061A40"
    secondary: "#60A5FA"
    on-secondary: "#002B75"
    background: "#0B1528"
    on-background: "#F4F7FE"
    surface: "#122347"
    on-surface: "#F4F7FE"
    outline: "#94A3B8"
    outline-variant: "#263D6B"
```

## Typography

MASAR pairs **Inter** for English (`LTR`) with **Tajawal** for Arabic (`RTL`). Both typefaces share clean geometric proportions, generous x-heights, and crisp legibility across desktop dashboards, auth forms, and mobile viewports.

- Use `font-display`, `font-headline`, `font-title`, `font-body`, and `font-label` (Inter) for English screens, and `font-arabic` (Tajawal) for Arabic screens or bilingual toggles.
- Maintain a 1.25 modular scale with tight line heights on display/headlines (`1.15–1.25`) and comfortable reading rhythm on body copy (`1.5`).

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  arabic-headline:
    fontFamily: "Tajawal"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0px
  arabic-body:
    fontFamily: "Tajawal"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  arabic-label:
    fontFamily: "Tajawal"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

MASAR is a **desktop-first responsive web application** built on a **12-column fluid grid** (`max-w-[1280px]` centered container) that adapts gracefully to tablet (8 columns) and mobile (4 columns).

- **Spacing Scale:** Built on a strict `4px` / `8px` base unit (`gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section: 48px`).
- **Desktop Layout:** Generous `32px` card padding and split-screen or centered-panel compositions for authentication and booking flows, with `24px`–`32px` horizontal page margins.
- **Tablet & Mobile Reflow:** At `md` (`768px`) and below, multi-column split panels stack vertically (`16px`–`20px` page margins), navigation collapses cleanly, and touch targets remain at least `44px` tall.
- **RTL/LTR Mirroring:** Always use logical spacing and alignment (`text-start`, `ms-*`, `me-*`, `ps-*`, `pe-*`) rather than `left`/`right` so switching between `dir="ltr"` and `dir="rtl"` requires zero layout overrides.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

MASAR uses **Tonal Layering + Low-Contrast Outlines** rather than heavy drop shadows:

- **Base Canvas:** `bg-light-background` (`#F5F6FA`) separates the page backdrop from interactive content.
- **Primary Cards & Auth Panels:** `bg-light-surface` (`#FFFFFF`) with a crisp `1px` `border-light-outline-variant` (`#E2E2EC`) and a subtle navy-tinted ambient shadow (`0 8px 30px rgba(25, 42, 86, 0.06)`).
- **Nested Containers & Inputs:** `bg-light-surface-variant` (`#F0F0FA`) or `bg-light-surface` with `1px` `border-light-outline-variant` that shifts to `border-light-secondary` (`#4263EB`) on focus.

## Shapes

Consistent with the approved UI elements, MASAR combines **pill-shaped actions and status badges** with **softly rounded cards and icon tiles**:

- **Buttons & Status Badges:** `rounded-full` (`9999px`) for primary, secondary, and status pills (`Accepted`, `Rejected`, `Pending`).
- **Inputs & Icon Buttons:** `rounded-md` (`12px`) for form inputs, dropdowns, and soft square icon buttons.
- **Cards & Modals:** `rounded-lg` (`16px`) to `rounded-xl` (`24px`) for content cards, auth panels, and hero banners.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Interactive controls respond immediately (`120ms`), while cards and drawers enter with a smooth deceleration curve. All animations honor `prefers-reduced-motion` and animate only `transform`, `opacity`, `background-color`, and `border-color`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Clear, encouraging, and student-friendly — never bureaucratic. In English, use concise sentence case ("Book a Ride", "Verify your university email"). In Arabic, use natural modern standard Arabic ("احجز رحلتك", "تحقق من بريدك الجامعي").
- **Terminology:** Use consistent terms across both languages: *Ride* / *رحلة*, *Driver* / *سائق*, *Passenger* / *راكب*, *University ID* / *الرقم الجامعي*.
- **Action Labels:** Verb-first, outcome-oriented labels ("Sign In", "Create Account", "Send Verification Code") rather than generic "Submit" or "OK".
- **Status & Feedback:** Never rely on color alone — pair status colors with an icon and clear label (`Accepted`, `Rejected`, `Pending` / `مقبول`, `مرفوض`, `قيد الانتظار`). Error messages state what went wrong and how to fix it.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

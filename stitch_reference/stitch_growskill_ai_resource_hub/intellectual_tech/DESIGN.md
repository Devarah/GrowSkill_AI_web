---
name: Intellectual Tech
colors:
  surface: '#fbf8ff'
  surface-dim: '#dbd9e1'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f2fb'
  surface-container: '#efecf5'
  surface-container-high: '#eae7ef'
  surface-container-highest: '#e4e1ea'
  on-surface: '#1b1b21'
  on-surface-variant: '#454652'
  inverse-surface: '#303036'
  inverse-on-surface: '#f2eff8'
  outline: '#767683'
  outline-variant: '#c6c5d4'
  surface-tint: '#4c56af'
  primary: '#000666'
  on-primary: '#ffffff'
  primary-container: '#1a237e'
  on-primary-container: '#8690ee'
  inverse-primary: '#bdc2ff'
  secondary: '#006875'
  on-secondary: '#ffffff'
  secondary-container: '#00e3fd'
  on-secondary-container: '#00616d'
  tertiary: '#071e27'
  on-tertiary: '#ffffff'
  tertiary-container: '#1e333c'
  on-tertiary-container: '#859ba6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000767'
  on-primary-fixed-variant: '#343d96'
  secondary-fixed: '#9cf0ff'
  secondary-fixed-dim: '#00daf3'
  on-secondary-fixed: '#001f24'
  on-secondary-fixed-variant: '#004f58'
  tertiary-fixed: '#cfe6f2'
  tertiary-fixed-dim: '#b4cad6'
  on-tertiary-fixed: '#071e27'
  on-tertiary-fixed-variant: '#354a53'
  background: '#fbf8ff'
  on-background: '#1b1b21'
  surface-variant: '#e4e1ea'
typography:
  h1:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 80px
---

## Brand & Style

The design system is built upon the "Intellectual Tech" aesthetic, positioning the product as a sophisticated authority in the AI space. It targets a professional audience seeking clarity amidst the noise of rapid technological shifts. 

The style is **Corporate Modern** with a lean toward academic precision. It emphasizes high-quality typography, a structured information hierarchy, and expansive whitespace to reduce cognitive load. The emotional response is one of calm confidence—reassuring the user that they are using a curated, high-value resource rather than a cluttered marketplace.

## Colors

The palette uses **Deep Indigo** as the anchor, establishing trust and institutional weight. **Electric Cyan** serves as the high-energy accent, reserved for critical calls-to-action, success states, and progress indicators, representing the "spark" of AI innovation.

**Slate Gray** provides a functional mid-tone for secondary text and borders, ensuring the UI feels grounded. The background remains **Pure White** to maximize legibility and maintain a clean, airy laboratory feel. Interactive elements should utilize Indigo for stable actions and Cyan for transformative or "new" AI-driven features.

## Typography

The typography strategy pairs **Plus Jakarta Sans** for headings with **Inter** for functional copy. Plus Jakarta Sans adds a modern, slightly geometric character to titles, while Inter ensures maximum readability for dense resource descriptions and directory listings.

To maintain the "Intellectual" aesthetic, use generous line heights (1.6x) for body text to facilitate long-form reading. Use Slate Gray for body copy and Deep Indigo for headings to create a clear visual distinction between structure and content.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model for desktop to ensure content remains readable and focused, transitioning to a fluid layout for mobile devices. The rhythm is based on an 8px base unit.

A 12-column grid is standard, with generous 24px gutters to prevent information density from feeling overwhelming. Vertical rhythm is critical; use large 80px gaps between major sections to allow the "Intellectual Tech" aesthetic room to breathe. Components should favor internal padding over external margins to maintain a structured, card-like appearance.

## Elevation & Depth

Visual hierarchy is achieved through **Ambient Shadows** and **Tonal Layering**. Surfaces should appear to float subtly above the white background, using very soft, low-opacity Deep Indigo shadows (e.g., `rgba(26, 35, 126, 0.05)`).

- **Level 0 (Background):** Pure White (#FFFFFF).
- **Level 1 (Cards/Inputs):** White surface with a 1px Slate Gray border at 10% opacity and a soft shadow.
- **Level 2 (Hover/Active):** Slightly increased shadow spread and a subtle 1px Electric Cyan border to indicate interactivity.
- **Level 3 (Modals):** High-diffusion shadows to pull the element significantly forward, blurring the background beneath to maintain focus.

## Shapes

The shape language is consistently **Rounded**, using an 8px base radius for standard components (buttons, inputs) and 12px-16px for larger containers (cards, featured sections).

This moderate rounding strikes a balance between the "technical" feel of sharp corners and the "approachable" feel of pill shapes. It suggests a professional tool that is modern yet disciplined. Use fully rounded "pill" shapes exclusively for tags and status indicators (chips) to differentiate them from actionable buttons.

## Components

### Buttons
- **Primary:** Deep Indigo background, White text. 8px border radius. No gradient.
- **Secondary:** Transparent background, Deep Indigo 1.5px border.
- **Accent/AI:** Electric Cyan background, Deep Indigo text (for high-contrast visibility).

### Cards
- White background with a 12px border radius. 
- Use a subtle border (`#455A64` at 10% alpha) instead of heavy shadows for a cleaner look.
- Header area should use a subtle gray wash or Deep Indigo text for the title.

### Input Fields
- 8px border radius with a Slate Gray border. 
- On focus, the border transitions to Electric Cyan with a soft glow (2px spread).
- Labels should be positioned above the field in Inter (14px).

### Chips & Tags
- Pill-shaped (fully rounded).
- Use a very light tint of Electric Cyan with Deep Indigo text for "AI-generated" content.
- Use Slate Gray tints for categorical tags.

### Additional Components
- **Resource Grid:** A structured list view for AI tools with clear metadata (pricing, category, rating).
- **Quick-Search Bar:** A prominent, elevated search component with an Electric Cyan focus state, acting as the primary hub entry point.
- **Educational Tooltips:** Clean, Indigo-themed popovers used to explain technical AI terminology to the user.
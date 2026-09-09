---
name: Kinetic Obsidian
colors:
  surface: '#0e1416'
  surface-dim: '#0e1416'
  surface-bright: '#343a3c'
  surface-container-lowest: '#090f11'
  surface-container-low: '#171d1e'
  surface-container: '#1b2122'
  surface-container-high: '#252b2d'
  surface-container-highest: '#303638'
  on-surface: '#dee3e6'
  on-surface-variant: '#bcc9cd'
  inverse-surface: '#dee3e6'
  inverse-on-surface: '#2b3133'
  outline: '#869397'
  outline-variant: '#3d494c'
  surface-tint: '#4cd7f6'
  primary: '#4cd7f6'
  on-primary: '#003640'
  primary-container: '#06b6d4'
  on-primary-container: '#00424f'
  inverse-primary: '#00687a'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#ffb873'
  on-tertiary: '#4b2800'
  tertiary-container: '#e89337'
  on-tertiary-container: '#5b3200'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#acedff'
  primary-fixed-dim: '#4cd7f6'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#ffdcbf'
  tertiary-fixed-dim: '#ffb873'
  on-tertiary-fixed: '#2d1600'
  on-tertiary-fixed-variant: '#6a3b00'
  background: '#0e1416'
  on-background: '#dee3e6'
  surface-variant: '#303638'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  data-mono:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  container-max: 1280px
  gutter: 20px
---

## Brand & Style
The design system is engineered for high-performance utility, catering to players who prioritize data-driven optimization over visual spectacle. The brand personality is clinical, energized, and precise. By blending **Minimalism** with subtle **Cyberpunk** influences, the UI creates a "command center" atmosphere that feels both advanced and focused.

The aesthetic avoids the typical clutter of gaming media, opting instead for a "Decision-first" philosophy. This means reducing cognitive load through high-contrast hierarchies, utilizing negative space to isolate critical build metrics, and employing light as a functional signifier rather than just decoration. The emotional response should be one of clarity and competitive advantage.

## Colors
The palette is rooted in a deep obsidian foundation to minimize eye strain during long sessions. 

- **Primary (Electric Cyan):** Used exclusively for primary actions, critical data points, and active states. It should feel like it's "powered on."
- **Secondary (Vivid Violet):** Used for secondary interactive elements or to differentiate specific data categories (e.g., defensive vs. offensive stats).
- **Surface & Background:** The background is a flat obsidian. Surfaces use subtle linear gradients (top-to-bottom) starting from Slate 800 to Slate 900 to provide a sense of structure without heavy shadows.
- **Accents:** High-saturation Green and Amber are reserved for qualitative labels ("Strengths" vs "Trade-offs"), ensuring immediate scannability of build pros and cons.

## Typography
The typography system prioritizes technical precision. **Geist** provides a sharp, geometric feel for headings and UI labels, emphasizing the "tool" nature of the product. **Inter** is used for body text to ensure maximum legibility for build descriptions and technical notes.

Tight tracking is applied to all headlines to create a dense, "locked-in" appearance. For numerical data, tabular figures should be enabled to ensure stats align perfectly in comparison tables and charts.

## Layout & Spacing
The layout follows a strict 4px soft grid. Components are grouped into logical clusters using ample white space (or "dark space") to prevent the data-heavy interface from feeling overwhelming.

- **Grid:** A 12-column fluid grid for desktop, collapsing to 4 columns for mobile.
- **Margins:** 24px on desktop, 16px on mobile.
- **Content Density:** High. Elements like stat-bars and comparison chips should be compact, allowing users to see multiple "Build Specs" within a single viewport without excessive scrolling.

## Elevation & Depth
Depth is communicated through **Tonal Layers** and **Luminescence** rather than physical shadows.

- **Surfaces:** Use a 1px inner stroke (#334155) on cards to define edges against the background.
- **Glows:** Interactive elements (like a selected build card) should employ a soft outer glow using the Primary color with 20% opacity and a 16px blur.
- **Layering:** Level 0 is the Obsidian background. Level 1 is the Slate Surface card. Level 2 (Modals/Tooltips) uses a slightly lighter Slate tint with a more pronounced 1px border.

## Shapes
The shape language is "Soft-Technical." Elements use a 4px (0.25rem) base radius to maintain a modern, clean look while appearing more precise and "engineered" than fully rounded alternatives. 

Buttons and input fields follow this 4px rule, while data-pills (Chips) may use a fully rounded "Pill" shape to distinguish them as static informational elements rather than primary containers.

## Components
- **Buttons:** Primary buttons are solid Electric Cyan with black text for maximum contrast. Secondary buttons use a ghost style with a 1px Electric Cyan border and no fill.
- **Stat Bars:** Backgrounds are Slate 900. The "fill" is a gradient of Primary Cyan. Use a subtle glow on the tip of the progress bar to indicate "current potential."
- **Build Cards:** Should feature a 1px border. On hover, the border transitions from Slate 700 to Electric Cyan.
- **Chips (Strengths/Trade-offs):** Small, condensed labels. Strengths use a Success Green tint background (10% opacity) with solid Green text. Trade-offs use an Amber equivalent.
- **Input Fields:** Darker than the card surface (#0F172A). Focus states are indicated by a 1px Electric Cyan border and a subtle inner glow.
- **Comparison Table:** Alternate row colors are not used; instead, use 1px horizontal dividers in Slate 800 to maintain a minimalist look.
- **Data Visuals:** Radar charts and line graphs should use high-stroke weights (2px+) in Primary and Secondary colors to pop against the dark background.
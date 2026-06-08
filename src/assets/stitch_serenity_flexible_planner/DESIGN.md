---
name: Serenity System
colors:
  surface: '#f9f9f7'
  surface-dim: '#dadad8'
  surface-bright: '#f9f9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f2'
  surface-container: '#eeeeec'
  surface-container-high: '#e8e8e6'
  surface-container-highest: '#e2e3e1'
  on-surface: '#1a1c1b'
  on-surface-variant: '#434843'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#737872'
  outline-variant: '#c3c8c1'
  surface-tint: '#4e6353'
  primary: '#4c6151'
  on-primary: '#ffffff'
  primary-container: '#647a69'
  on-primary-container: '#f6fff4'
  inverse-primary: '#b5ccb8'
  secondary: '#4f6168'
  on-secondary: '#ffffff'
  secondary-container: '#d2e6ed'
  on-secondary-container: '#55676e'
  tertiary: '#695a41'
  on-tertiary: '#ffffff'
  tertiary-container: '#837258'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e9d4'
  primary-fixed-dim: '#b5ccb8'
  on-primary-fixed: '#0c1f13'
  on-primary-fixed-variant: '#374b3c'
  secondary-fixed: '#d2e6ed'
  secondary-fixed-dim: '#b6cad1'
  on-secondary-fixed: '#0c1e23'
  on-secondary-fixed-variant: '#384a50'
  tertiary-fixed: '#f6dfc0'
  tertiary-fixed-dim: '#d9c4a5'
  on-tertiary-fixed: '#251a07'
  on-tertiary-fixed-variant: '#53452e'
  background: '#f9f9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e1'
typography:
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '300'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '300'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: '500'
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
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 48px
---

## Brand & Style
The design system is centered on the concept of "Digital Respite." It targets high-achievers and individuals prone to burnout who require a productivity tool that lowers cortisol levels rather than inducing anxiety. The brand personality is gentle, supportive, and grounded.

The visual style is a hybrid of **Organic Minimalism** and **Soft Glassmorphism**. It prioritizes breathability through expansive whitespace and subtle depth. By utilizing translucent layers and soft background blurs, the UI feels lightweight and ethereal, as if elements are floating in a calm, atmospheric space. The emotional response should be one of immediate relief and focused clarity.

## Colors
The palette is inspired by natural landscapes—forest mist, still water, and coastal dunes. 

- **Primary (Sage):** Used for main actions and steady-state progress.
- **Secondary (Muted Blue):** Used for secondary navigation and calming focus modes.
- **Tertiary (Warm Sand):** Used for highlights and celebratory UI moments.
- **Neutral (Off-White):** The foundation of the system, providing a soft, non-reflective surface that reduces eye strain.

**Priority Levels:**
1. **Non-negotiable:** A deep, grounded forest green. High contrast against the background to signify importance.
2. **Should do:** Our standard Sage. Balanced and visible.
3. **Nice to do:** A desaturated, lighter tint of Sage. Recedes visually to reduce pressure.
4. **Pleasures:** A soft, warm apricot/sand accent. Signals self-care and reward.

## Typography
The typography strategy balances the geometric confidence of Montserrat with the contemporary, legible warmth of DM Sans. 

Headlines use a light weight (300) to maintain an "airy" feel even at large sizes. Letter spacing is slightly tightened on large displays to maintain cohesion. Body text is set with generous line height (1.6) to ensure the eye never feels crowded. All labels use a medium weight with slight tracking for high glanceability in dense task lists.

## Layout & Spacing
The system utilizes a **Fluid Grid** with significant "Safe Zones." 

- **Desktop:** 12-column grid with wide 48px margins to push content toward the center, creating a focused, pillar-like layout.
- **Mobile:** 4-column grid with 20px margins. 
- **Vertical Rhythm:** Built on an 8px base unit. Component spacing should lean toward the larger side (e.g., using 32px or 48px between sections) to avoid a cluttered "to-do list" aesthetic. Content should never feel cramped against the edges of the screen.

## Elevation & Depth
Depth in this design system is achieved through **Tonal Stacking** and **Glassmorphism**, rather than traditional heavy shadows.

- **Level 0 (Base):** The `neutral_color_hex` background.
- **Level 1 (Cards):** White background at 60-80% opacity with a 16px backdrop blur. A very fine 1px border (white at 40% opacity) provides definition.
- **Level 2 (Floating/Active):** An extra-diffused "Ambient Glow" shadow: `box-shadow: 0 12px 32px rgba(122, 144, 126, 0.08)`. The shadow color is tinted with the Primary Sage to keep it organic.
- **Interactions:** When an item is pressed, it should "sink" slightly (reduce shadow/blur) to feel tactile and responsive.

## Shapes
The shape language is consistently **Rounded**. Sharp corners are avoided to maintain the "Soft" aesthetic.

Standard components (Cards, Inputs) use an 8px (`rounded-md`) radius. Primary buttons and Priority Chips use a 16px (`rounded-lg`) or fully pill-shaped radius to feel more inviting to the touch. Icons should always be contained within circular or soft-square frames.

## Components
- **Buttons:** Primary buttons are pill-shaped with a soft gradient or solid Sage. Secondary buttons use the Glassmorphic style (translucent white with a blur).
- **Priority Chips:**
    - *P1:* Solid deep green, white text.
    - *P4:* Soft sand background, deep sand text.
- **Task Cards:** Use the Level 1 elevation. Include a thin-line icon for the task category. The card should have a 1px "inner glow" border to separate it from the background.
- **Input Fields:** Minimalist design. Only a bottom border or a very subtle soft-grey fill. Focus states use a gentle glow rather than a thick border.
- **Checkboxes:** Custom circular checkboxes. When checked, they fill with a soft Sage fade rather than a harsh "X" or "Check" mark, symbolizing a peaceful completion.
- **Lists:** High-density lists are avoided. Every list item has at least 12px of vertical padding.
- **Icons:** 1.5pt stroke width, rounded caps and corners. Never filled except for active navigation states.
---
name: Serene Dental
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#41474e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#72787f'
  outline-variant: '#c1c7cf'
  surface-tint: '#2f6388'
  primary: '#003b5a'
  on-primary: '#ffffff'
  primary-container: '#1a5276'
  on-primary-container: '#94c5ee'
  inverse-primary: '#9bccf6'
  secondary: '#526069'
  on-secondary: '#ffffff'
  secondary-container: '#d3e2ed'
  on-secondary-container: '#56656e'
  tertiary: '#003f2d'
  on-tertiary: '#ffffff'
  tertiary-container: '#005940'
  on-tertiary-container: '#39d7a4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cbe6ff'
  primary-fixed-dim: '#9bccf6'
  on-primary-fixed: '#001e30'
  on-primary-fixed-variant: '#0e4b6e'
  secondary-fixed: '#d6e5ef'
  secondary-fixed-dim: '#bac9d3'
  on-secondary-fixed: '#0f1d25'
  on-secondary-fixed-variant: '#3b4951'
  tertiary-fixed: '#67fcc6'
  tertiary-fixed-dim: '#44dfab'
  on-tertiary-fixed: '#002116'
  on-tertiary-fixed-variant: '#00513a'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is built on a "Spa-Dental" narrative, intentionally moving away from the sterile, cold aesthetics of traditional dentistry. The brand personality is professional yet deeply calming, targeting patients who value both clinical excellence and emotional comfort. 

The design style is **Corporate Modern with Minimalist influences**, emphasizing heavy whitespace and a rhythmic use of refined typography. It uses soft transitions and high-quality imagery to evoke a sense of tranquility and precision. Every interface element is designed to reduce cognitive load and anxiety, projecting a high-end, boutique experience that feels approachable and trustworthy.

## Colors

The palette is anchored in deep blues to establish authority and trust. The primary deep blue is reserved for critical information architecture and high-level headings. The secondary soft sky blue is used for large-scale background shapes and subtle container fills to soften the visual impact.

The fresh teal blue serves as the primary action color, providing a "healing" and "hygienic" visual cue for CTAs. The warm gold is used sparingly as an "Excellence" accent for trust badges, certifications, and premium service highlights. Backgrounds remain predominantly pure white to maintain an airy feel, using light gray only to differentiate content sections.

## Typography

This design system utilizes a high-contrast typographic pairing to balance tradition and modernity. **Playfair Display** provides a sophisticated, editorial feel for headings, suggesting a premium, "white-glove" service. **Inter** is used for all functional text and body copy to ensure maximum legibility and a friendly, systematic tone.

For mobile layouts, display sizes scale down significantly to maintain readability without overwhelming the viewport. Letter spacing is tightened slightly on large serif headlines to maintain a cohesive visual block. Labels and small navigation elements use a slightly heavier weight of Inter with increased tracking for clarity.

## Layout & Spacing

The layout philosophy follows a **fixed-width centered grid** for desktop to maintain a controlled, editorial appearance, and a fluid grid for mobile. We use an 8px spacing scale to ensure consistent proportions. 

Generous "breathable" margins (80px+) are used between major landing sections to reinforce the relaxing spa aesthetic. Content is organized into a 12-column grid on desktop. On mobile devices, side margins are set to 24px, and vertical spacing is compressed slightly to 48px between sections to maintain momentum while scrolling.

## Elevation & Depth

To maintain the "airy" feel, this design system avoids heavy shadows. Instead, it utilizes **Tonal Layers** and **Ambient Shadows**. 

Depth is primarily communicated through subtle color shifts between the white background and light gray containers. When elevation is required (e.g., for cards or floating navigation), use "extra-diffused" shadows: a large blur radius (20px-40px) with very low opacity (4-8%) and a slight blue tint (#1a5276) to keep the shadow "cool" and integrated with the brand colors. Ghost borders (1px solid #f1f3f5) are preferred over shadows for static interface elements.

## Shapes

The shape language is defined as **Rounded**, avoiding sharp surgical corners in favor of approachable, friendly geometry. All primary containers and buttons use a base radius of 0.5rem (8px). 

Large cards and promotional banners should utilize `rounded-xl` (1.5rem) to emphasize the soft, modern aesthetic. Icons should follow a "rounded-cap" style to match the overall softness of the interface. Circles are used exclusively for avatars and specific status indicators.

## Components

### Buttons
Primary CTAs use the teal blue background with white text, utilizing a medium-weight Inter font. Secondary buttons use a primary blue outline with a transparent background. Hover states should involve a subtle shift in brightness rather than a color change.

### Cards
Cards are the primary container for services and testimonials. They feature a white background, a 1px light gray border, and a very soft ambient shadow on hover. Padding within cards should be generous (min 32px).

### Input Fields
Fields use a light gray background (#f8f9fa) with a subtle bottom border. On focus, the border transitions to the primary deep blue. Labels should remain visible above the input area in a `body-sm` size.

### Trust Badges & Highlights
Use the warm gold accent for star ratings, "Award Winning" badges, and specific professional certifications. These should be small and used sparingly to maintain their "premium" value.

### Appointment Scheduler
A custom component featuring a clean calendar view with plenty of whitespace. Selected dates use the teal blue "action" color to signify progress and health.
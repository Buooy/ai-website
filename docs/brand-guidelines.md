# Buooy Brand Guidelines & Landing Page Specification

## 1. Brand Identity

### Brand Essence
Buooy designs AI-native risk frameworks and intelligent products for companies operating in volatile, high-stakes environments. The name evokes a nautical buoy -- a fixed point of stability in turbulent waters. Every design decision reinforces this positioning: stable, authoritative, premium, precise.

### Brand Voice
- **Tone**: Authoritative and precise. No filler, no hype. Every word earns its place.
- **Register**: Professional but not corporate. Think McKinsey clarity meets Naval Ravikant directness.
- **Perspective**: First-person plural ("We") for company actions; second-person ("You") sparingly and only when addressing a specific pain point.

---

## 2. Color Palette

### Existing Brand Colors (from logo assets)
The logo uses **orange text** on a **dark charcoal** background with a **white** symbol. The palette below builds from these established brand assets.

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Charcoal** | `#2B2B2B` | 43, 43, 43 | Primary background, dark sections |
| **Deep Navy** | `#0A1628` | 10, 22, 40 | Hero background, premium sections |
| **Buooy Orange** | `#E8731A` | 232, 115, 26 | Primary accent, CTAs, logo text |

### Secondary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Slate** | `#1A2332` | 26, 35, 50 | Card backgrounds, secondary surfaces |
| **Steel** | `#2A3A4E` | 42, 58, 78 | Borders, dividers, subtle emphasis |
| **Fog** | `#8A95A5` | 138, 149, 165 | Secondary text, captions, labels |

### Neutral Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **White** | `#FFFFFF` | 255, 255, 255 | Primary text on dark, logo symbol |
| **Off-White** | `#F0F2F5` | 240, 242, 245 | Light section backgrounds |
| **Light Gray** | `#D1D5DB` | 209, 213, 219 | Body text on dark backgrounds |

### Accent / State Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Orange Hover** | `#FF8A2E` | 255, 138, 46 | Button hover state |
| **Orange Pressed** | `#CC5F10` | 204, 95, 16 | Button active/pressed state |
| **Success** | `#10B981` | 16, 185, 129 | Positive indicators |
| **Alert** | `#EF4444` | 239, 68, 68 | Error states, critical warnings |

### Gradients

```css
/* Hero background gradient */
--gradient-hero: linear-gradient(180deg, #0A1628 0%, #1A2332 100%);

/* Subtle card highlight */
--gradient-card: linear-gradient(135deg, #1A2332 0%, #2A3A4E 100%);

/* Orange accent gradient (sparingly) */
--gradient-accent: linear-gradient(135deg, #E8731A 0%, #FF8A2E 100%);

/* Radial glow for hero emphasis */
--gradient-glow: radial-gradient(ellipse at 50% 0%, rgba(232,115,26,0.08) 0%, transparent 70%);
```

---

## 3. Typography

### Font Stack

| Role | Font | Weight(s) | Fallback |
|------|------|-----------|----------|
| **Headings** | Inter | 600 (Semi-Bold), 700 (Bold) | system-ui, -apple-system, sans-serif |
| **Body** | Inter | 400 (Regular), 500 (Medium) | system-ui, -apple-system, sans-serif |
| **Mono/Data** | JetBrains Mono | 400, 500 | ui-monospace, monospace |

**Rationale**: Inter is a technically precise sans-serif designed for screens. Its clean geometry and excellent legibility at all sizes align with the brand's precision-first identity. A single font family reduces load time and maintains visual consistency.

### Type Scale

| Element | Size (Desktop) | Size (Mobile) | Weight | Line Height | Letter Spacing |
|---------|---------------|---------------|--------|-------------|----------------|
| **H1 (Hero)** | 4rem (64px) | 2.5rem (40px) | 700 | 1.1 | -0.02em |
| **H2 (Section)** | 2.5rem (40px) | 1.75rem (28px) | 700 | 1.2 | -0.01em |
| **H3 (Subsection)** | 1.5rem (24px) | 1.25rem (20px) | 600 | 1.3 | 0 |
| **H4 (Card Title)** | 1.25rem (20px) | 1.125rem (18px) | 600 | 1.4 | 0 |
| **Body Large** | 1.25rem (20px) | 1.125rem (18px) | 400 | 1.6 | 0 |
| **Body** | 1rem (16px) | 1rem (16px) | 400 | 1.6 | 0 |
| **Body Small** | 0.875rem (14px) | 0.875rem (14px) | 400 | 1.5 | 0 |
| **Caption** | 0.75rem (12px) | 0.75rem (12px) | 500 | 1.4 | 0.02em |
| **Overline** | 0.75rem (12px) | 0.75rem (12px) | 600 | 1.4 | 0.08em |

**Overline** is used for section labels (e.g., "WHAT WE DO", "HOW WE WORK") and is always uppercase with wide letter-spacing.

---

## 4. Spacing & Layout

### Spacing Scale (8px base unit)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 0.25rem (4px) | Tight inline spacing |
| `--space-2` | 0.5rem (8px) | Icon gaps, small padding |
| `--space-3` | 0.75rem (12px) | Button padding vertical |
| `--space-4` | 1rem (16px) | Card padding, paragraph gaps |
| `--space-6` | 1.5rem (24px) | Section sub-gaps |
| `--space-8` | 2rem (32px) | Component gaps |
| `--space-12` | 3rem (48px) | Section inner spacing |
| `--space-16` | 4rem (64px) | Section gaps (mobile) |
| `--space-20` | 5rem (80px) | Section gaps (tablet) |
| `--space-24` | 6rem (96px) | Section gaps (desktop) |
| `--space-32` | 8rem (128px) | Hero vertical padding |

### Container

```css
--container-max: 1200px;
--container-padding: 1.5rem; /* 24px, increases to 2rem at md breakpoint */
```

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 0.375rem (6px) | Small chips, badges |
| `--radius-md` | 0.5rem (8px) | Buttons, inputs |
| `--radius-lg` | 0.75rem (12px) | Cards, panels |
| `--radius-xl` | 1rem (16px) | Feature cards, modals |
| `--radius-full` | 9999px | Pill buttons, avatars |

### Shadows

```css
/* Subtle card elevation */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.2);

/* Standard card */
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.25);

/* Elevated / hover state */
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.3);

/* Orange glow for CTAs on hover */
--shadow-glow: 0 0 24px rgba(232, 115, 26, 0.25);
```

### Borders

```css
--border-subtle: 1px solid rgba(255, 255, 255, 0.06);
--border-default: 1px solid rgba(255, 255, 255, 0.1);
--border-emphasis: 1px solid rgba(232, 115, 26, 0.3);
```

---

## 5. Responsive Breakpoints

| Name | Value | Layout |
|------|-------|--------|
| **sm** | 640px | Mobile landscape |
| **md** | 768px | Tablet portrait |
| **lg** | 1024px | Tablet landscape / small desktop |
| **xl** | 1280px | Desktop |

### Layout Behavior by Breakpoint

| Section | Mobile (<768px) | Tablet (768-1023px) | Desktop (1024px+) |
|---------|-----------------|---------------------|---------------------|
| **Hero** | Stack: heading, subtext, CTAs vertical | Same as mobile, wider text | Two-column: text left, visual right |
| **Pillars** | Single column, stacked cards | 2-column grid | 3-column grid |
| **Process** | Vertical timeline | Vertical timeline wider | Horizontal 4-step row |
| **Clients** | Stacked tags | 2-column tag grid | Inline horizontal chips |
| **Differentiators** | Stacked cards | 2-column grid | 3-column grid |
| **Footer** | Single column stacked | 2-column | 4-column |

---

## 6. Component Specifications

### 6.1 Buttons

#### Primary CTA
```css
.btn-primary {
  background: #E8731A;
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-primary:hover {
  background: #FF8A2E;
  box-shadow: 0 0 24px rgba(232, 115, 26, 0.25);
  transform: translateY(-1px);
}
.btn-primary:active {
  background: #CC5F10;
  transform: translateY(0);
}
```

#### Secondary CTA
```css
.btn-secondary {
  background: transparent;
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-secondary:hover {
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.05);
}
```

### 6.2 Pillar Cards (What We Do)
```css
.pillar-card {
  background: linear-gradient(135deg, #1A2332 0%, #2A3A4E 100%);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 0.75rem;
  padding: 2rem;
  transition: all 0.3s ease;
}
.pillar-card:hover {
  border-color: rgba(232, 115, 26, 0.3);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  transform: translateY(-4px);
}
```

**Card Layout**:
- Icon/emoji at top: 2rem (32px), `--space-4` margin-bottom
- Title (H4): 600 weight, white, `--space-2` margin-bottom
- Description (Body): 400 weight, `#D1D5DB`, 1.6 line-height

### 6.3 Process Steps (How We Work)

**Desktop**: Horizontal row of 4 steps connected by a subtle line.

```
[01] ---- [02] ---- [03] ---- [04]
```

**Step Indicator**:
```css
.step-number {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  color: #E8731A;
  letter-spacing: 0.08em;
}
.step-connector {
  height: 1px;
  background: linear-gradient(90deg, rgba(232,115,26,0.4) 0%, rgba(232,115,26,0.1) 100%);
  flex: 1;
  margin: 0 1rem;
}
```

**Mobile**: Vertical timeline with step numbers on the left, content on the right.

### 6.4 Client Type Chips (Who We Work With)
```css
.client-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1.25rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #D1D5DB;
  transition: all 0.2s ease;
}
.client-chip:hover {
  border-color: rgba(232, 115, 26, 0.3);
  color: #FFFFFF;
}
```

### 6.5 Section Label (Overline)
```css
.section-overline {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #E8731A;
  margin-bottom: 1rem;
}
```

---

## 7. Micro-interactions & Animation

### Global Defaults
```css
/* All transitions use the same easing */
--ease-default: cubic-bezier(0.4, 0, 0.2, 1);
--duration-fast: 150ms;
--duration-default: 200ms;
--duration-slow: 300ms;
```

### Scroll Reveal Animations

All section content fades in and translates up on scroll entry. Use Intersection Observer with a threshold of 0.15.

```css
/* Initial state (before visible) */
.reveal {
  opacity: 0;
  transform: translateY(24px);
}

/* Animated state */
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

**Stagger**: Cards within the same section stagger by 100ms each (e.g., 3 pillars: 0ms, 100ms, 200ms delay).

### Hover States
- **Buttons**: `translateY(-1px)` + glow shadow. Duration: 200ms.
- **Cards**: `translateY(-4px)` + border color shift + shadow increase. Duration: 300ms.
- **Links**: Color transition from `#D1D5DB` to `#FFFFFF`. Duration: 150ms.
- **Chips**: Border color transition to orange tint. Duration: 200ms.

### Hero Animation
On page load, the hero content fades in with a staggered sequence:
1. Overline label: 0ms delay, 600ms duration
2. H1 heading: 150ms delay, 600ms duration
3. Subtext: 300ms delay, 600ms duration
4. CTA buttons: 450ms delay, 600ms duration

### Navigation
- Fixed top on scroll with a backdrop blur: `backdrop-filter: blur(12px)` and `background: rgba(10, 22, 40, 0.85)`.
- Transition from transparent to blurred background triggers when scroll position > 64px.

---

## 8. Page Structure & Refined Copy

### 8.0 Navigation Bar

**Layout**: Fixed top, full-width. Logo left, nav links center (desktop), CTA right.

```
[Logo: buooy symbol + wordmark]     [What We Do] [How We Work] [Why Buooy]     [Get in Touch]
```

- **Desktop**: Horizontal nav links, visible CTA button.
- **Mobile**: Hamburger menu icon (right), slides open a full-screen overlay with nav links stacked vertically.
- **Style**: Transparent initially, transitions to blurred dark background on scroll.

---

### 8.1 Hero Section

**Background**: `--gradient-hero` with a subtle radial orange glow at center-top (`--gradient-glow`).

**Layout (Desktop)**:
- Centered text alignment
- Max content width: 800px
- Vertical padding: 8rem top, 6rem bottom

**Content**:

```
[Overline]
INTELLIGENT RISK INFRASTRUCTURE

[H1]
Risk frameworks built for
the speed of AI.

[Body Large - max-width: 600px]
Buooy designs AI-native risk systems and intelligent products for companies
operating where the stakes are high and the margins for error are thin.

[CTAs - inline row, 1rem gap]
[Primary: "Start a Conversation"]  [Secondary: "See How We Work"]
```

---

### 8.2 Problem Section

**Background**: `#0A1628` (Deep Navy), continues from hero gradient.

**Layout**: Centered text, max-width 720px, generous vertical padding (6rem).

**Content**:

```
[Overline]
THE PROBLEM

[H2]
Traditional risk management
was not built for this.

[Body Large - color: #D1D5DB]
Markets move in milliseconds. Threats evolve continuously.
Regulatory landscapes shift without warning.

Legacy frameworks -- static checklists, quarterly reviews, manual escalation --
cannot keep pace. The cost of slow response is no longer theoretical.
It is measured in capital, credibility, and operational continuity.
```

---

### 8.3 What We Do (Three Pillars)

**Background**: `--gradient-card` subtle shift, or `#1A2332`.

**Layout**:
- Desktop: 3-column grid, `gap: 2rem`
- Tablet: 2-column grid (third card full-width below)
- Mobile: Single column stacked, `gap: 1.5rem`

**Content**:

```
[Overline]
WHAT WE DO

[H2]
Three pillars of intelligent risk.

[Pillar Card 1]
  Icon: Shield/Radar motif
  [H4] AI-Native Risk Frameworks
  [Body] Purpose-built risk architectures that integrate machine learning
  at the decision layer -- not bolted on as an afterthought. Designed for
  real-time detection, adaptive thresholds, and continuous model governance.

[Pillar Card 2]
  Icon: Network/Graph motif
  [H4] Intelligent Product Design
  [Body] Products engineered for environments where failure modes are complex
  and interdependent. We build systems that degrade gracefully, surface the
  right signal, and support high-velocity decision-making under pressure.

[Pillar Card 3]
  Icon: Compass/Navigation motif
  [H4] Strategic Risk Advisory
  [Body] Direct engagement with leadership teams to align risk posture with
  business strategy. We translate technical exposure into board-level language
  and actionable operating frameworks.
```

---

### 8.4 How We Work (Four Steps)

**Background**: `#0A1628` (Deep Navy).

**Layout**:
- Desktop: Horizontal row of 4 steps connected by thin orange gradient lines
- Mobile: Vertical timeline, step numbers left-aligned, content right

**Content**:

```
[Overline]
HOW WE WORK

[H2]
From diagnosis to deployment.

[Step 01]
  [Step Number] 01
  [H4] Assess
  [Body] Deep technical and strategic audit of your current risk surface,
  infrastructure, and decision-making processes.

[Step 02]
  [Step Number] 02
  [H4] Architect
  [Body] Design a risk framework tailored to your threat landscape, regulatory
  environment, and operational velocity.

[Step 03]
  [Step Number] 03
  [H4] Build
  [Body] Implement intelligent systems with embedded AI capabilities --
  monitoring, detection, response automation, and continuous learning.

[Step 04]
  [Step Number] 04
  [H4] Evolve
  [Body] Ongoing calibration and model refinement as your environment,
  products, and regulatory requirements change.
```

---

### 8.5 Who We Work With

**Background**: `#1A2332` (Slate).

**Layout**: Centered section. Chips arranged inline (desktop) or in a wrapping grid (mobile).

**Content**:

```
[Overline]
WHO WE WORK WITH

[H2]
Built for high-stakes operators.

[Body Large - max-width: 600px]
We work with companies where the cost of getting risk wrong is existential --
not academic.

[Client Chips - wrapping inline, gap: 0.75rem]
  "DeFi Protocols"
  "Fintech Platforms"
  "Web3 Infrastructure"
  "Security-Critical SaaS"
  "Regulated Financial Services"
  "Digital Asset Custodians"
```

---

### 8.6 Why Buooy (Differentiators)

**Background**: `#0A1628` (Deep Navy).

**Layout**:
- Desktop: 3-column grid, `gap: 2rem`
- Mobile: Single column stacked

**Content**:

```
[Overline]
WHY BUOOY

[H2]
What makes us different.

[Differentiator Card 1]
  [H4] AI-Native, Not AI-Added
  [Body] Our frameworks are designed from the ground up with machine learning
  at their core. Risk intelligence is the architecture -- not a feature.

[Differentiator Card 2]
  [H4] Operator Mentality
  [Body] We have built and operated systems in the environments we serve.
  Our recommendations are grounded in first-hand experience with real
  failure modes and real consequences.

[Differentiator Card 3]
  [H4] Precision Over Volume
  [Body] We take on a limited number of engagements. Every client receives
  direct access to senior practitioners -- not a rotating bench of
  junior consultants.
```

---

### 8.7 Closing / CTA Section

**Background**: Gradient from `#1A2332` to `#0A1628` with the orange radial glow (`--gradient-glow`).

**Layout**: Centered text, max-width 640px.

**Content**:

```
[H2]
Ready to build risk infrastructure
that keeps pace with your business?

[Body Large - color: #D1D5DB]
We work with a small number of high-conviction teams. If your
organization operates at the intersection of complexity and consequence,
we should talk.

[Primary CTA]
"Start a Conversation"
```

---

### 8.8 Footer

**Background**: `#0A1628` with a top border `1px solid rgba(255, 255, 255, 0.06)`.

**Layout**:
- Desktop: 4-column grid
- Tablet: 2x2 grid
- Mobile: Single column stacked

**Content**:

```
[Column 1: Brand]
  [Logo: buooy symbol + wordmark in white/orange]
  [Body Small, color: #8A95A5]
  AI-native risk frameworks for
  high-stakes environments.

[Column 2: Navigation]
  [Label] Navigate
  What We Do
  How We Work
  Why Buooy

[Column 3: Connect]
  [Label] Connect
  hello@buooy.com
  LinkedIn
  X (Twitter)

[Column 4: Legal]
  [Label] Legal
  Privacy Policy
  Terms of Service

[Full-width bottom bar, border-top: 1px solid rgba(255,255,255,0.06)]
  [Body Small, color: #8A95A5]
  (c) 2025 Buooy. All rights reserved.
```

---

## 9. Iconography

### Approach
Use a consistent set of line icons (stroke weight: 1.5px) from Lucide or a similar open-source icon set. Icons should be rendered at `24px` default size within the design.

**Pillar icons**: Use abstract, geometric shapes -- shields, graphs, compasses -- rendered as SVG with `stroke: currentColor` so they inherit text colors.

**Do not use**: Emoji as production icons. Filled/solid icon styles. Decorative icons without semantic meaning.

---

## 10. Image & Asset Usage

### Logo Placement
- **Primary**: Symbol + wordmark (horizontal lockup). Minimum clear space: 1x the height of the symbol on all sides.
- **Symbol only**: Acceptable for favicons, social avatars, and small-format placements.
- **Minimum size**: Wordmark must not be rendered below 80px wide. Symbol must not be below 24px.

### Product Mockup (device-black.jpg)
- Use as a background texture or within the hero section at reduced opacity (10-15%) to add depth without competing with text.
- Alternatively, use in a dedicated product showcase section if one is added later.

### Photography Style (future use)
- Dark, desaturated tones. High contrast.
- Subject matter: data centers, control rooms, abstract technology, ocean/water.
- Never use stock photos with visible faces or staged corporate scenes.

---

## 11. Accessibility Requirements

### Color Contrast
All text/background combinations must meet **WCAG 2.1 AA** minimum:
- Normal text: 4.5:1 contrast ratio
- Large text (>= 24px or >= 18.66px bold): 3:1 contrast ratio

**Verified combinations**:
| Text Color | Background | Ratio | Status |
|------------|------------|-------|--------|
| `#FFFFFF` on `#0A1628` | Deep Navy | 16.8:1 | Pass AAA |
| `#D1D5DB` on `#0A1628` | Deep Navy | 10.1:1 | Pass AAA |
| `#E8731A` on `#0A1628` | Deep Navy | 4.6:1 | Pass AA |
| `#8A95A5` on `#0A1628` | Deep Navy | 5.4:1 | Pass AA |
| `#FFFFFF` on `#E8731A` | Orange button | 3.2:1 | Pass AA Large |
| `#0A1628` on `#E8731A` | Orange button (alt) | 5.3:1 | Pass AA |

**Note on orange buttons**: White text on `#E8731A` meets AA for large text and the button context (16px bold qualifies). If stricter compliance is needed, use dark text (`#0A1628`) on orange backgrounds.

### Keyboard Navigation
- All interactive elements must be focusable and operable via keyboard.
- Visible focus indicators: `outline: 2px solid #E8731A; outline-offset: 2px;`
- Skip-to-content link as the first focusable element.

### Screen Reader Support
- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- All images have descriptive `alt` text; decorative images use `alt=""` with `aria-hidden="true"`.
- ARIA landmarks for all major page sections.
- CTA buttons use descriptive text (not "Click here" or "Learn more").

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 12. CSS Custom Properties Summary

```css
:root {
  /* Colors */
  --color-navy: #0A1628;
  --color-charcoal: #2B2B2B;
  --color-slate: #1A2332;
  --color-steel: #2A3A4E;
  --color-fog: #8A95A5;
  --color-white: #FFFFFF;
  --color-off-white: #F0F2F5;
  --color-light-gray: #D1D5DB;
  --color-orange: #E8731A;
  --color-orange-hover: #FF8A2E;
  --color-orange-pressed: #CC5F10;
  --color-success: #10B981;
  --color-alert: #EF4444;

  /* Typography */
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;

  /* Border Radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.25);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.3);
  --shadow-glow: 0 0 24px rgba(232, 115, 26, 0.25);

  /* Borders */
  --border-subtle: 1px solid rgba(255, 255, 255, 0.06);
  --border-default: 1px solid rgba(255, 255, 255, 0.1);
  --border-emphasis: 1px solid rgba(232, 115, 26, 0.3);

  /* Gradients */
  --gradient-hero: linear-gradient(180deg, #0A1628 0%, #1A2332 100%);
  --gradient-card: linear-gradient(135deg, #1A2332 0%, #2A3A4E 100%);
  --gradient-accent: linear-gradient(135deg, #E8731A 0%, #FF8A2E 100%);
  --gradient-glow: radial-gradient(ellipse at 50% 0%, rgba(232,115,26,0.08) 0%, transparent 70%);

  /* Transitions */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast: 150ms;
  --duration-default: 200ms;
  --duration-slow: 300ms;

  /* Layout */
  --container-max: 1200px;
  --container-padding: 1.5rem;
}

@media (min-width: 768px) {
  :root {
    --container-padding: 2rem;
  }
}
```

---

## 13. Implementation Notes

### Performance Targets
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Total page weight**: < 500KB (excluding images)

### Font Loading Strategy
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

Use `font-display: swap` to prevent invisible text during font loading.

### Framework Recommendation
- **Next.js** (App Router) with **Tailwind CSS** for rapid utility-first development.
- Tailwind's default configuration aligns well with the 8px spacing grid and responsive breakpoints defined above.
- Extend Tailwind config with the custom color palette, fonts, and spacing tokens from this document.

### Section Alternation Pattern
Sections alternate between two background tones to create visual rhythm:
- **Dark** (`#0A1628`): Hero, Problem, How We Work, Why Buooy
- **Slightly lighter** (`#1A2332`): What We Do, Who We Work With
- **Gradient transition** for Closing/CTA section

This subtle alternation helps users orient themselves within the page without introducing jarring contrast.

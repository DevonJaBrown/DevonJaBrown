# Cadence AI — Brand Style Guide

> *"Your virtual growth team."*
> For independent artists who want to professionalize their marketing.

---

## 1. Brand Essence

| Attribute | Description |
|-----------|-------------|
| **Mission** | Drive authentic discovery and listener growth for independent artists — without artificial streaming methods. |
| **Vibe** | Creative, professional, empowering, smart. Not corporate. |
| **Tone of Voice** | Direct, encouraging, human, no jargon. Like a knowledgeable friend who believes in your music. |
| **Archetype** | The Ally / The Magician — we empower artists with near-magical AI tools while staying grounded in real music industry know-how. |

---

## 2. Logo

### Primary Logo (Horizontal)
Full lockup: icon + wordmark "Cadence AI" side by side.

![Cadence AI Main Logo](./cadence-ai-logo-main.png)

### Icon / Symbol
Standalone mark used for favicon, app icon, social avatar.

![Cadence AI Icon](./cadence-ai-icon.png)

### Badge / Stacked Logo
Vertical arrangement for tight spaces (social media profiles, merch, mobile).

![Cadence AI Badge](./cadence-ai-badge.png)

### Logo Usage Rules
- **Clear space:** Preserve at minimum the height of the "C" on all sides.
- **Minimum size:** Horizontal: 120px wide. Icon: 32px. Badge: 80px wide.
- **Do not** stretch, rotate, apply effects, add drop shadows (outside approved uses), or place on low-contrast backgrounds.
- **On dark backgrounds:** Use the light/white version of the logo.
- **On light backgrounds:** Use the full-color version.

---

## 3. Color Palette

### Primary Colors

| Swatch | Name | Hex | Usage |
|--------|------|-----|-------|
| ■ | **Deep Indigo** | `#1E0B3E` | Primary backgrounds, hero sections, dark mode base |
| ■ | **Royal Purple** | `#7C3AED` | Primary actions, buttons, links, interactive elements |

### Secondary & Accent

| Swatch | Name | Hex | Usage |
|--------|------|-----|-------|
| ■ | **Warm Amber** | `#F59E0B` | Highlights, badges, stage-light effects, CTA accents |
| ■ | **Electric Teal** | `#06B6D4` | AI/tech features, data visualizations, secondary accents |
| ■ | **Soft Pink** | `#F472B6` | Playful accents, community features, sharing/social elements |

### Neutral Palette

| Swatch | Name | Hex | Usage |
|--------|------|-----|-------|
| ■ | **Deep Space** | `#0F0A1A` | Backgrounds (default dark) |
| ■ | **Slate** | `#1E1B2E` | Cards, surfaces, modals |
| ■ | **Mist** | `#6B6580` | Secondary text, subtle borders |
| ■ | **Warm Ivory** | `#F8F5F0` | Light mode background, text on dark |
| ■ | **White** | `#FFFFFF` | Text on dark, cards on light |

### Semantic Colors

| Swatch | Name | Hex | Usage |
|--------|------|-----|-------|
| ■ | **Emerald** | `#10B981` | Success, growth metrics, listener gains |
| ■ | **Rose** | `#F43F5E` | Errors, warnings, urgent alerts |

### Color Pairing Rules
- **Headings on dark:** White (`#FFFFFF`) or Warm Amber (`#F59E0B`)
- **Headings on light:** Deep Indigo (`#1E0B3E`)
- **Body on dark:** Warm Ivory (`#F8F5F0`) or Mist (`#6B6580`)
- **Body on light:** Slate (`#1E1B2E`)
- **Primary CTA:** Royal Purple (`#7C3AED`) background, White text
- **CTA Hover:** Deep Indigo (`#1E0B3E`) background, White text
- **Secondary CTA:** Transparent with Royal Purple border

---

## 4. Typography

### Primary Typefaces

| Role | Font | Weight | Fallback |
|------|------|--------|----------|
| **Heading 1-3** | `Space Grotesk` | 600 (Semibold), 700 (Bold) | `sans-serif` |
| **Heading 4-6** | `Space Grotesk` | 500 (Medium) | `sans-serif` |
| **Body** | `Inter` | 400 (Regular), 500 (Medium) | `sans-serif` |
| **Small / Caption** | `Inter` | 400 (Regular) | `sans-serif` |
| **Monospace (data/metrics)** | `JetBrains Mono` | 400, 500 | `monospace` |

### Type Scale

| Level | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| H1 | 48px / 3rem | 1.1 | 700 | Hero headlines, page titles |
| H2 | 36px / 2.25rem | 1.15 | 700 | Section headings |
| H3 | 28px / 1.75rem | 1.2 | 600 | Card headings, feature titles |
| H4 | 22px / 1.375rem | 1.25 | 600 | Subsection headings |
| H5 | 18px / 1.125rem | 1.3 | 600 | Minor headings |
| Body L | 18px / 1.125rem | 1.6 | 400 | Lead paragraphs, hero body |
| Body | 16px / 1rem | 1.6 | 400 | Default body text |
| Body S | 14px / 0.875rem | 1.5 | 400 | Captions, metadata |
| Mono | 14px / 0.875rem | 1.4 | 400 | Stats, metrics, code |

### How to Import (Google Fonts)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
```

---

## 5. Design Patterns

### Buttons
- **Primary:** Royal Purple `#7C3AED` bg, White text, rounded-lg (8px), hover darkens to `#6D28D9`
- **Secondary:** Transparent, 1.5px Royal Purple border, Royal Purple text
- **Ghost:** Transparent, white/gray text with subtle hover background
- **CTA / Featured:** Warm Amber `#F59E0B` bg, Deep Indigo text, standout treatment

### Cards & Surfaces
- Background: `#1E1B2E` (Slate) on dark, `#FFFFFF` on light
- Border: `rgba(255,255,255,0.06)` on dark, `rgba(0,0,0,0.08)` on light
- Border radius: 12px (standard), 16px (featured), 8px (compact)
- Shadow (dark): `0 4px 20px rgba(0,0,0,0.3)`

### Gradients
- **Hero / Featured:** `linear-gradient(135deg, #1E0B3E 0%, #7C3AED 50%, #F59E0B 100%)`
- **Card accent:** `linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)`
- **Glow effects:** Use Warm Amber or Electric Teal as subtle glow behind key elements

### Iconography
- Use outlined (stroke) icons at 1.5-2px stroke width
- Consistent corner rounding (rounded, not sharp)
- Default color: Mist `#6B6580` or inherit from surrounding text

---

## 6. Brand Voice & Copy Guidelines

### Personality
- **Confident but not arrogant** — we know our stuff, but the artist is the star
- **Encouraging** — "You make the music. We handle the rest."
- **Direct, no fluff** — artists don't have time for jargon
- **Human, not robotic** — even though AI powers us, we talk like real people

### Phrases to Use
- "Your growth team."
- "Authentic discovery. Real listeners."
- "You focus on the art. We'll grow the audience."
- "Smart marketing for independent artists."

### Phrases to Avoid
- "Leverage," "synergize," "paradigm," "disrupt" — corporate buzzwords
- "Buy listeners" or "fake streams" — we're against this
- Overly technical AI jargon — artists care about results, not algorithms

---

## 7. Logo & Asset File Inventory

| File | Description |
|------|-------------|
| `cadence-ai-logo-main.png` | Horizontal logo with icon + wordmark (1536×1024) |
| `cadence-ai-icon.png` | Square icon symbol, favicon-ready (1024×1024) |
| `cadence-ai-badge.png` | Vertical stacked badge logo (1024×1024) |

---

## 8. Application to Website

The brand system above should be applied to the website at `/home/team/shared/site/`:

- **Dark mode default** with Deep Indigo (`#1E0B3E`) hero backgrounds
- Royal Purple (`#7C3AED`) primary buttons and interactive elements
- Warm Amber (`#F59E0B`) for CTAs, highlights, and stage-light effects
- Space Grotesk for headings, Inter for body text
- Gradient hero sections using the brand gradient
- Clean, minimal layout that puts the artist's story first

---

*Cadence AI — Brand Guide v1.0*
*Last updated: 2026-06-25*
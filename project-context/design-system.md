# Kanso-Inspired Design System

> This is opinionated but faithful to the site’s look & feel: big editorial type, lots of air, grayscale UI, soft motion, and strict rhythm. It includes tokens, components, interaction/motion specs, accessibility rules, and starter code.

---

## 1) Foundations

### 1.1 Brand Voice & Principles

* **Calm, precise, minimalist.** Hero copy is short and declarative; section intros are crisp; labels are deliberate (“Selected Work.”, “Why us”, “Our process…”). ([kanso.framer.media][1])
* **Editorial hierarchy > decoration.** Images are large, type carries the weight; accents are sparse.
* **Modular sections.** Reusable blocks: Hero, Project Grid, “Why us” features, Process steps, Pricing, Testimonials, FAQ accordion, Blog list, Contact CTA. ([kanso.framer.media][1])

### 1.2 Color

> The site reads as neutral monochrome with subtle divider tints. Provide both light & dark themes (it ships with a dark variant). ([kanso-dark.framer.media][2])

**CSS variables (light):**

```css
:root {
  --bg: #FFFFFF;
  --fg: #0A0A0A;           /* primary text */
  --muted-fg: #5A5A5A;     /* secondary text */
  --subtle-fg: #8A8A8A;    /* tertiary/meta */
  --border: #EAEAEA;       /* dividers/cards */
  --elev: #F7F7F7;         /* subtle surfaces */
  --accent: #0A0A0A;       /* buttons/links default */
  --accent-contrast: #FFFFFF;
  --highlight: #111111;    /* hover foreground */
}
```

**CSS variables (dark):**

```css
:root[data-theme="dark"] {
  --bg: #0B0B0B;
  --fg: #F3F3F3;
  --muted-fg: #B0B0B0;
  --subtle-fg: #8E8E8E;
  --border: #242424;
  --elev: #151515;
  --accent: #FFFFFF;
  --accent-contrast: #0B0B0B;
  --highlight: #EAEAEA;
}
```

> If you want a gentle brand accent later (rare on Kanso), introduce one desaturated color (e.g., a warm gray-beige) at ≤5% usage.

### 1.3 Typography

* **Display/Hero:** Large, tight-tracking grotesk/neo-grotesk (e.g., *Inter, Geist, Söhne, Suisse Intl* — pick one family and stick to it). Headlines are bold but not heavy, with tight line-height.
* **Body:** Same family, regular; highly readable; generous line-height.
* **Numerals & meta:** Tabular numerals for stat blocks (“15+ Years”, “4.9/5”). ([kanso.framer.media][1])

**Type ramp (rem):**

* H1 / Display: 4.0–5.0 (64–80px) / lh 0.95
* H2: 2.25 (36px) / lh 1.05
* H3: 1.5 (24px) / lh 1.15
* Lead: 1.25 (20px) / lh 1.5
* Body: 1.0 (16px) / lh 1.65
* Small: 0.875 (14px) / lh 1.6
* Eyebrow/Kicker/Meta: 0.75–0.875, letter-spacing +2–4

### 1.4 Spacing & Layout

* **8-pt base grid** with section rhythm at 24/32px multiples.
* **Max content width:** 1200–1280px.
* **Grid:** 12-col on desktop (gaps 24–32px), 6-col tablet, single-col mobile.
* **Section padding:** Desktop 96–128px top/bottom, Mobile 64–80px.
* **Card radius:** 12px (very subtle), **Borders:** 1px.

---

## 2) Components (Specs)

> Each component below mirrors a section seen on the site and is built to be reusable.

### 2.1 Top Nav

* **Layout:** Left logo, right nav links (About / Projects / Blog / Start a project). Sticky optional. ([kanso.framer.media][1])
* **States:** Default (muted), Hover (fg), Active (fg + underline 2px inset).
* **Links spacing:** 24–32px.
* **CTA:** “Start a project” as outlined button.

### 2.2 Hero / Masthead

* **Content:** Eyebrow (optional), H1 (single bold line or two lines), supporting sentence. Occasional repeating marquee copy on scroll. ([kanso.framer.media][1])
* **Media:** Optional reel play button.
* **Spacing:** Top 144px, bottom 96px.
* **Motion:** Text fade-in + 4px upward shift (240ms), media slow scale-in (320ms, 0.9→1.0).

### 2.3 Project Grid (Selected Work)

* **Card:** Image cover (ratio \~4:3/1:1), below it Title / Year / Category. On hover, image scales 1.02 and title shifts +2px. ([kanso.framer.media][1])
* **Grid:** 3-up desktop, 2-up tablet, 1-up mobile.
* **Meta style:** Small + muted.

### 2.4 “Why Us” Feature Tiles

* **Pattern:** Section headline + short promise; 4–6 compact tiles with icon/image and concise blurb (e.g., “Collaborative Approach”, “Consistent Quality”). ([kanso.framer.media][1])
* **Card:** Border 1px, radius 12px, padding 20–24px.

### 2.5 Process Steps

* **Structure:** 4 steps (Discover, Define, Design, Deliver), each with numeric index + short paragraph. Often carousel/columns. ([kanso.framer.media][1])
* **Design:** Big step number (mono/tabular helps), label (H3), body (sm).
* **Connection:** A fine horizontal rule or dotted connector between steps.

### 2.6 Pricing Tabs

* **Toggle:** “Monthly / Project based” with a pill switch or segmented control. ([kanso.framer.media][1])
* **Cards:** Title, price line, 5–8 bullets, CTA. Use checkmarks (muted) for included items.
* **Note:** Keep it monochrome; emphasis via weight/scale.

### 2.7 Testimonial Carousel

* **Elements:** Quote, name, role, optional avatar, rating (4.9/5), arrows. ([kanso.framer.media][1])
* **Motion:** Snap x-axis carousel; 240ms; easing `cubic-bezier(.2,.8,.2,1)`.

### 2.8 FAQ Accordion

* **Item:** Question row (bold label + chevron) reveals answer with height auto + 8px fade/slide. Groups of \~6–8. ([kanso.framer.media][1])
* **Accessibility:** Entire row clickable, `aria-expanded` controlled, focus ring visible.

### 2.9 Blog List

* **Card:** Date (meta), Title (H3), Blurb (body), Tag. 3-up grid desktop, 1-up mobile. ([kanso.framer.media][3])

### 2.10 Contact CTA

* **Pattern:** Minimal text + primary CTA (“Start a project” / “Let’s talk”). Keep it roomy. ([kanso.framer.media][1])

---

## 3) Interaction & Motion

* **Global Enter:** Sections animate in on scroll at \~15% viewport: fade from 0→1, translateY 8px→0, 200–260ms, stagger 60ms (headings first).
* **Hover:** Images scale 1.01–1.03; shadows stay minimal (or none). Links underline grows in from center.
* **Pressed:** Buttons depress 1px; reduce scale to 0.99 for 80ms.
* **Focus:** 2px focus ring using `--accent` at 50% alpha.

---

## 4) Accessibility

* **Color contrast:** Maintain ≥ 4.5:1 for body text, ≥ 3:1 for large headings. Prefer pure grayscale to keep contrast predictable.
* **Hit areas:** Min 40×40px.
* **Keyboard:** All nav, tabs, carousels, and accordions keyboard-operable; visible focus.
* **Semantic HTML:** `<section>` with labelled headings, `<nav>`, `<main>`, `<figure>` with `<figcaption>`, `<button>` for toggles.

---

## 5) Content Patterns

* **Headlines:** Short, declarative (“Selected Work.” “Pricing Plans.”). Trailing period feels on-brand. ([kanso.framer.media][1])
* **Microcopy:** Confident but calm (“No excess, no fluff.”). ([kanso.framer.media][1])
* **Stats:** Compact, with plus signs and percent (“15+”, “97%”). Tabular numerals recommended. ([kanso.framer.media][1])

---

## 6) Tokenized Code (Drop-in)

### 6.1 CSS Variables + Base

```css
:root { /* light */ 
  --bg:#FFF; --fg:#0A0A0A; --muted-fg:#5A5A5A; --subtle-fg:#8A8A8A;
  --border:#EAEAEA; --elev:#F7F7F7;
  --accent:#0A0A0A; --accent-contrast:#FFF; --highlight:#111;
  --radius:12px; --sp:8px; --container:1200px;
}

[data-theme="dark"] { 
  --bg:#0B0B0B; --fg:#F3F3F3; --muted-fg:#B0B0B0; --subtle-fg:#8E8E8E;
  --border:#242424; --elev:#151515;
  --accent:#FFF; --accent-contrast:#0B0B0B; --highlight:#EAEAEA;
}

html { font-feature-settings: "ss01" on, "tnum" on; }
body {
  background:var(--bg); color:var(--fg);
  font-family: system-ui, Inter, ui-sans-serif, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji";
  line-height:1.65;
}
.container { max-width:var(--container); margin-inline:auto; padding-inline:24px; }
.hr { height:1px; background:var(--border); }
.card { border:1px solid var(--border); border-radius:var(--radius); background:var(--bg); }
```

### 6.2 Tailwind Config Tokens (optional)

```js
// tailwind.config.js
export default {
  theme: {
    container: { center: true, padding: '24px' },
    extend: {
      colors: {
        bg: 'var(--bg)', fg: 'var(--fg)', muted: 'var(--muted-fg)',
        subtle: 'var(--subtle-fg)', border: 'var(--border)', elev: 'var(--elev)',
        accent: 'var(--accent)', accentc: 'var(--accent-contrast)'
      },
      borderRadius: { lg: 'var(--radius)' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      spacing: { 1: '8px', 2: '16px', 3: '24px', 4: '32px', 6: '48px', 8: '64px', 12: '96px' }
    }
  }
}
```

### 6.3 Component Blueprints

**Button**

```html
<button class="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2 text-sm font-medium
               text-fg hover:bg-elev hover:-translate-y-0.5 active:translate-y-0 transition
               focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-border">
  Start a project
</button>
```

**Nav**

```html
<header class="container flex h-16 items-center justify-between">
  <a class="text-sm font-semibold">Kanso®</a>
  <nav class="hidden md:flex gap-6 text-sm text-muted">
    <a class="hover:text-fg">About</a><a class="hover:text-fg">Projects</a>
    <a class="hover:text-fg">Blog</a>
    <a class="border border-border rounded-lg px-3 py-1.5 text-fg hover:bg-elev">Start a project</a>
  </nav>
</header>
```

**Project Card**

```html
<article class="group">
  <div class="overflow-hidden rounded-lg border border-border">
    <img src="/img/project.jpg" class="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
  </div>
  <div class="mt-3 flex items-center justify-between">
    <h3 class="text-lg font-semibold">Lune</h3>
    <div class="text-sm text-subtle">2025 • App Visual Direction</div>
  </div>
</article>
```

**Process Step**

```html
<div class="grid md:grid-cols-4 gap-6">
  <div class="space-y-2">
    <div class="text-subtle text-sm">01</div>
    <h4 class="font-semibold">Discover</h4>
    <p class="text-muted text-sm">We begin by listening and researching your goals.</p>
  </div>
  <!-- Repeat -->
</div>
```

**FAQ Item (details/summary)**

```html
<details class="border-t border-border py-4">
  <summary class="flex cursor-pointer list-none items-center justify-between text-base font-medium">
    What services do you offer?
    <span class="text-subtle">⌄</span>
  </summary>
  <p class="mt-3 text-muted">Brand identity, digital design, art direction, and strategy.</p>
</details>
```

---

## 7) Page Templates

* **Home:** Hero → Selected Work grid → “Why us” features → Stats band → Process → Pricing → Testimonials → FAQ → Blog list → Contact CTA. ([kanso.framer.media][1])
* **Projects:** Grid with filters (optional), Project detail with big imagery, left-aligned text column.
* **About:** Mission paragraph, capabilities/services list, stats, team (optional), contact.
* **Blog:** 3-up grid; detail page with wide images and generous margins. ([kanso.framer.media][3])
* **Contact:** Slim form + short copy; invite to schedule.

---

## 8) Theming & Mode

* Add a theme toggle that flips `data-theme="dark"` on `<html>` (colors already variable-driven).
* Respect `prefers-color-scheme` for initial mode; persist user choice to `localStorage`.
* Keep assets neutral so both themes look equally crisp. (The site publishes distinct light/dark variants.) ([kanso-dark.framer.media][2])

---

## 9) QA Checklist (Dev-ready)

* Typography renders with consistent optical sizes across breakpoints.
* Image hover scale doesn’t trigger layout shift (use `overflow-hidden`).
* Reduce motion preference respected: gate scroll/entrance animations behind `@media (prefers-reduced-motion: reduce)`.
* All interactive text has a visible focus style and ≥3:1 contrast.
* Carousel/accordion controls reachable via keyboard; `aria-*` states correct.

---

### Notes from the source site I mirrored

* Sections/titles used verbatim like “Selected Work.” “Pricing Plans.” “Wondering How We Work?” “Latest insights from our blog.” (useful as on-brand text defaults). ([kanso.framer.media][1])
* A distinct dark version exists with identical structure (so one component library should drive both). ([kanso-dark.framer.media][2])

If you want, I can drop this into a single **Figma-style tokens file** or a **Tailwind preset** so your dev can plug it straight into your build.

[1]: https://kanso.framer.media/ "Kanso - Design Agency Framer Template"
[2]: https://kanso-dark.framer.media/ "Kanso - Design Agency Framer Template"
[3]: https://kanso.framer.media/blog?utm_source=chatgpt.com "Blog. - Kanso - Design Agency Framer Template"

# PizzaioloKL — Landing Page MVP Plan & Dev Checklist

> **Project brief:** Build a 3-page landing site for Pizzaiolo Wangsa Maju (@pizzaiolokl), a wood-fired sourdough pizzeria in Wangsa Maju, Kuala Lumpur. The brand is craft-Italian late-night — slow-fermented dough, hand-stretched, brick oven, premium toppings. Opened August 2025. Tech stack: Astro + Tailwind CSS + Framer Motion (via React islands) + Vercel deployment. Mobile-first, fast on 4G.
>
> **Language policy: ALL CONTENT IN ENGLISH BY DEFAULT.** Italian words (Pizzaiolo, Margherita, Quattro, etc.) appear naturally as pizza names — keep them. Don't sprinkle in Italian phrases for "authenticity" — it reads as fake.
>
> **Note:** Pizzaiolo shares an address (55 Jalan Wangsa Delima 5) with Tiffin 55. Possibly same group. Worth asking the owner during outreach.

---

## 1. Brand Audit

**Identity:** Pizzaiolo · Wangsa Maju · Wood-fired sourdough pizzeria · Since August 2025

**Name meaning:** "Pizzaiolo" = pizza maker in Italian (specifically: the craftsman who makes Neapolitan pizza). The name itself is a statement — this is about the craft, not the volume.

**The hook:**
- Wood-fired brick oven — the visible flame is the brand symbol
- Slow-fermented sourdough dough (72-hour ferment standard for craft pizzerias)
- Hand-stretched, never machine-rolled
- Premium toppings — wagyu pizza confirmed available

**Signature items (from research):**
- **Garlic Moon** — garlic, Parmesan, mozzarella, cheddar, creamy white sauce (Eat Drink KL highlight)
- Wagyu pizza
- Likely classics: Margherita, Marinara, Quattro Formaggi, Diavola (verify with owner)

**Audience:** Late-night supper crowd, date-night couples, pizza connoisseurs, foodies who follow Eat Drink KL, people who want "real pizza, not Pizza Hut"

**Hours:** Approximately midnight–4am per FoodPanda (verify exact full-day hours)

**Vibe (inferred):** Industrial-meets-Italian — brick oven centerpiece, exposed wood, fire glow, wood serving boards

**Press / social proof:**
- Featured in Eat Drink KL (highlighted "Garlic Moon")
- 691 Google reviews at 4.9⭐ — highest rating in your lead list (quality-conscious owner)
- Active Instagram (@pizzaiolokl), active Facebook

**Possible parent business:** Same address as Tiffin 55 — could be sister concept. Don't assume; ask.

**Emotional positioning:** *"Slow dough. Real fire. Serious pizza."*

---

## 2. Design Direction

Visual language: **fire, flour, wood, char** — earthy and primal, but elevated.

### Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Background (primary, dark) | Charred Black | `#161210` |
| Background (warm dark) | Smoke Brown | `#241B16` |
| Surface / cards | Warm Paper | `#F2EBDA` |
| Text on dark | Flour Cream | `#EFE6D2` |
| Text on light | Charred Black | `#161210` |
| Accent (THE color) | Ember Orange | `#E55B1E` |
| Secondary accent | Tomato Red | `#A8261A` |
| Deep highlight | Olive Green | `#5C6B3E` |
| Muted | Stone Grey | `#594E47` |

**Why these:**
- Ember orange — the heart of a wood-fired oven
- Tomato red — sauce, Italian heritage (used sparingly, not stereotypically)
- Olive green — basil, oil, the fresh side of Italian
- Charred black — oven interior, the bottom of a perfect crust
- Warm paper — flour, parchment, dough at rest

### Typography

- **Display / Headings:** `Anton` or `Bebas Neue` — bold condensed sans, evokes Italian street signage and old-world pizzeria menus
- **Italic accent:** `Playfair Display` italic — for elegant moments
- **Body:** `Inter`
- **Numerals (prices):** `IBM Plex Mono` — old-school typewriter / receipt feel
- **Handwritten:** `Caveat` — for chalkboard "today's special" annotations

### Mood

Earthy · Fiery · Crafted · Late-Night · Italian Heritage · Confident · Unpretentious

Visual references: Una Pizza Napoletana, Roberta's Brooklyn, Pizzeria Mozza. NOT: Pizza Hut, Domino's, generic Italian clipart.

---

## 3. Tech Stack

Same as the other 4 brands.

| Layer | Tool |
|-------|------|
| Framework | Astro 5 + TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion (React islands) |
| Deployment | Vercel |
| Forms | Formspree |
| Analytics | Vercel Analytics |
| Icons | Lucide React |

---

## 4. Page Architecture

### Page 1 — Home (`/`)

1. **Sticky navbar** — charred black, Anton wordmark, links right (Home · The Menu · Story · Visit), ember WhatsApp accent
2. **Hero — full-viewport, dark, with fire**
   - Background: subtle ember-glow radial gradient with CSS opacity flicker (4s loop), or video of oven flames if owner provides
   - Eyebrow: "WANGSA MAJU · WOOD-FIRED · OPEN LATE"
   - Headline: **"Slow dough. Real fire."** — Anton, 80px+ desktop, 48px mobile
   - Subhead: "Hand-stretched sourdough, blistered in a wood-fired oven. Late-night pizza, made the way it should be."
   - CTAs: "See The Menu" (ember filled) + "Find Us" (outline)
   - Decorative corner: monospace "OVEN AT 480°C" in stone-grey, bottom-right
3. **The Process strip** (3-step visual)
   - 01 — 72-hour cold ferment (image of dough)
   - 02 — Hand-stretched, never rolled (image of stretching)
   - 03 — 90 seconds in 480° fire (image of pizza in oven)
   - Sequential reveal on scroll
4. **Signature Pizzas section** (3-card row)
   - Garlic Moon · Margherita · Wagyu (confirm with owner)
   - Each card: photo on warm-paper background, name in Anton, description, price in mono
5. **The Oven** (full-bleed, dramatic)
   - Large image of wood-fired oven with subtle ember glow overlay
   - Centered Playfair italic: *"Everything passes through here."*
6. **Reviews** — 3 reviews + "4.9 / 5 from 690+ pizza lovers on Google"
7. **Late-night banner** — full-width tomato red, marquee "OPEN TILL 4AM · FIRE STILL GOING ·"
8. **Find us teaser** — map + hours + Get Directions
9. **Footer** — wordmark, address, hours, socials, FoodPanda, "Wood-fired in Wangsa Maju."

### Page 2 — The Menu (`/menu`)

- **Menu Hero** — dark, smaller, headline "The Menu" + subhead "Sourdough crust, real ingredients, no shortcuts."
- **Categories (sticky tabs, ember underline on active):** Red Sauce Pizzas · White Pizzas · Specials · Antipasti · Drinks
- **Filter chips:** Halal ✓ · Vegetarian · Spicy 🔥 · Signature
- **Pizza grid:** 1-col mobile / 2 tablet / 3 desktop
  - Card: warm-paper bg, pizza photo top-down, name in Anton, ingredients in italic Playfair (smaller), price right-aligned in mono
  - Signature pizzas get ember-colored "🔥 SIGNATURE" badge
  - Hover: lift, ember-tinted shadow, slight zoom
- **Order CTA block** — heading "Hungry?" + WhatsApp + FoodPanda buttons

### Page 3 — Story & Visit (`/story`)

- **Hero:** "It starts with the dough." + subhead about slow fermentation
- **The Dough** — 2-col text + photo, story of the 72-hour ferment
- **The Fire** — 2-col reversed, the oven, 480°C, why wood vs gas
- **The Pizzaiolo** — the craft of hand-stretching, why no rolling pin
- **The Space** — full-bleed carousel of interior, oven shots, late-night atmosphere
- **Visit Us** — embedded Google Maps, address, hours (highlight late-night), phone, WhatsApp
- **Contact form** (Formspree) — Name, phone/email, message, optional reservation date/time
- **Social block** — Instagram (@pizzaiolokl), Facebook

---

## 5. Animation Plan

This brand = **kinetic but earthy** — fire flickers, dough rises, wood textures.

| Element | Animation | Detail |
|---------|-----------|--------|
| Hero ember background | CSS opacity flicker on radial gradient | 4s loop, gentle |
| Hero text | Strong slide-up + fade on load | 600ms ease-out |
| Process strip | Sequential reveal — 1 → 2 → 3 | 250ms stagger |
| Process numbers | Count up "01 → 02 → 03" | small detail |
| Signature pizzas | Fade-up on scroll | 400ms |
| Card hover | Lift 6px + ember-tinted shadow + zoom 1.04 | 300ms |
| Late-night banner | Marquee "OPEN TILL 4AM · FIRE STILL GOING ·" | 60s loop |
| Menu tabs | Animated underline (`layoutId`) | smooth |
| Menu cards | Fade-up stagger on scroll | 400ms |
| Order CTAs | Background swipe fill ember → tomato | 250ms |
| WhatsApp float | NO bounce, static | restraint |
| Section transitions | Astro view transitions | built-in |

**Rules:**
- Most durations under 600ms
- Marquee `aria-hidden="true"`
- Respect `prefers-reduced-motion`
- No floating particle effects (looks cheap)

---

## 6. Copywriting

### Voice

Confident, blunt, slightly proud. Short sentences. Real words. Avoid food-blog adjectives ("delectable," "succulent"). Use direct verbs: "blistered," "stretched," "fermented," "fired."

### Sample Copy

**Hero**
> WANGSA MAJU · WOOD-FIRED · OPEN LATE
> # Slow dough. Real fire.
> Hand-stretched sourdough, blistered in a wood-fired oven. Late-night pizza, made the way it should be.

**Process strip**
> 01 — 72-hour cold ferment. Time is an ingredient.
> 02 — Hand-stretched, never rolled. The pizzaiolo's hands shape every base.
> 03 — 90 seconds in 480° fire. Wood-fired. Charred. Done right.

**Signature pizzas intro**
> The ones we'd order ourselves. A short list, taken seriously.

**Garlic Moon description**
> Garlic, Parmesan, mozzarella, cheddar, creamy white sauce. Our most-ordered. There's a reason.

**The Oven section**
> Everything passes through here.
> The oven runs at 480°C. Pizzas cook in under 90 seconds. The crust comes out blistered, smoky, alive. Anything less and we're just heating dough.

**Late-night banner**
> Open till 4am. Fire still going.
> For the supper crowd, the after-shift, and the can't-sleep-need-pizza nights.

**Story hero**
> It starts with the dough.
> A pizzaiolo is the person who makes the pizza — by hand, with patience, in fire. We named ourselves after the craft because that's what this place is built on.

**Footer tagline**
> Wood-fired in Wangsa Maju.

**WhatsApp CTA**
> WhatsApp us — pre-orders, reservations, or just to ask what's good tonight.

### SEO Meta

- **Home title:** `Pizzaiolo Wangsa Maju | Wood-Fired Sourdough Pizza, Open Late`
- **Home meta description:** `Hand-stretched sourdough pizza, wood-fired in a brick oven. Late-night pizzeria in Wangsa Maju, Kuala Lumpur. Rated 4.9/5 by 690+ pizza lovers. Open till 4am.`
- **Schema:** Restaurant, servesCuisine: ["Pizza", "Italian", "Sourdough"], priceRange: "$$"
- **OG image:** Hero shot of pizza emerging from oven, ember glow, wordmark overlay

---

## 7. UI/UX Principles For This Brand

1. **Dark dominates** — most sections charred black or smoke brown. Light cards float on dark.
2. **The fire is the brand** — surface ember orange / oven imagery throughout.
3. **Type weight is bold** — Anton condensed sans is loud. Not a delicate brand.
4. **Photography is hot, not styled** — embrace blistered crusts, char marks, oil drips. No sterile lookbook shots.
5. **Mobile menu reads like a chalkboard** — confident hierarchy, mono prices that line up
6. **"Open till 4am" is a marketable hook** — surface multiple times
7. **Premium pricing is owned, not hidden** — the audience will pay for craft
8. **No emojis except 🔥 for spicy** — and even that, sparingly
9. **Wood / paper textures as background detail** — adds tactility without being skeuomorphic
10. **Late-night Wangsa Maju context matters** — neighborhood + supper-crowd identity is part of the brand

---

## 8. Content Needed From Owner

1. High-res hero shot of pizza coming out of oven (fire glow visible)
2. Photos of signature pizzas (top-down, wood boards or simple plates)
3. The oven itself — brick, flame, interior shot
4. Process photos — dough being stretched, peel sliding pizza in
5. Interior shots — late-night atmosphere
6. Confirmed full menu with prices and ingredient lists
7. Confirmed full operating hours
8. WhatsApp business number
9. Logo files (vector preferred)
10. Story/origin — who started it, why pizzaiolo, why wood-fired
11. Permission to quote Eat Drink KL feature
12. Clarify relationship to Tiffin 55 (same address)

---

## Phase-by-Phase Development Checklist

> Paste into Claude Code phase by phase. One at a time.

### Phase 0 — Project Setup

- [ ] Initialize Astro project with TypeScript strict mode
- [ ] Add Tailwind: `npx astro add tailwind`
- [ ] Add React: `npx astro add react`
- [ ] Install: `framer-motion`, `lucide-react`
- [ ] Install fonts via fontsource: `@fontsource/anton`, `@fontsource/inter`, `@fontsource/ibm-plex-mono`, `@fontsource/caveat`, `@fontsource/playfair-display`
- [ ] Folder structure:
  ```
  src/
    components/
    sections/
    layouts/BaseLayout.astro
    pages/index.astro, menu.astro, story.astro
    styles/global.css
    assets/images/{pizzas,oven,interior,process,logo}
    data/menu.json, reviews.json, site.json
  public/textures/
  ```
- [ ] Init Git, `.gitignore`, first commit
- [ ] Create `.env.example`: `PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_FORMSPREE_ID`

### Phase 1 — Design System

- [ ] Extend Tailwind theme with palette (charred-black, smoke-brown, warm-paper, flour-cream, ember-orange, tomato-red, olive-green, stone-grey)
- [ ] Configure font families: `font-display` (Anton), `font-body` (Inter), `font-mono` (IBM Plex Mono), `font-accent` (Caveat), `font-italic` (Playfair Display Italic)
- [ ] Custom Tailwind animations: `flame-flicker` (opacity 0.85→1.0, 4s loop), `slide-up`, `marquee`, `count-up`
- [ ] Add subtle paper-texture and wood-texture as background utilities (SVG noise filters or texture PNGs)
- [ ] Create `BaseLayout.astro` — dark theme default, fonts loaded with `font-display: swap`
- [ ] Create reusable components:
  - [ ] `Button.astro` — variants: primary (ember filled), outline (ember border), ghost
  - [ ] `Container.astro` — max-w-7xl, responsive padding
  - [ ] `SectionHeading.astro` — eyebrow (mono uppercase) + Anton headline + subhead
  - [ ] `Eyebrow.astro` — uppercase letter-spaced mono
  - [ ] `MenuItem.astro` — pizza card with name, ingredients, price
- [ ] Create `Navbar.astro` — charred black bg, Anton wordmark "PIZZAIOLO", mobile hamburger drawer with ember accents
- [ ] Create `Footer.astro` — charred black bg, 3-col, tagline "Wood-fired in Wangsa Maju."
- [ ] Create `WhatsAppFloat.astro` — fixed bottom-right, ember circle, no bounce
- [ ] Test responsiveness at 375px / 768px / 1440px

### Phase 2 — Data Files

- [ ] Create `src/data/site.json` — name "Pizzaiolo", tagline, address (55 Jalan Wangsa Delima 5), phone, WhatsApp, hours object, social URLs (@pizzaiolokl), foodpanda URL, Google Maps embed URL
- [ ] Create `src/data/menu.json` with categories: `Red Sauce Pizzas`, `White Pizzas`, `Specials`, `Antipasti`, `Drinks`
  - Each pizza: `name`, `ingredients` (array — display comma-separated), `description` (optional), `price` (number), `image`, `tags` (halal, vegetarian, spicy, signature)
  - Tag "Garlic Moon" and 2-3 others as `signature: true`
- [ ] Create `src/data/reviews.json` — 3 reviews with quote, name, rating, date

### Phase 3 — Home Page (`/`)

- [ ] **Hero section** (`src/sections/Hero.astro`):
  - Full viewport, dark background
  - Background: ember-glow radial gradient with CSS opacity flicker animation (4s loop)
  - Eyebrow: "WANGSA MAJU · WOOD-FIRED · OPEN LATE" — IBM Plex Mono, ember, tracking-widest
  - Headline: "Slow dough. Real fire." — Anton, 80px+ desktop / 48px mobile, flour-cream
  - Subhead: max-w 600px, flour-cream
  - CTAs: "See The Menu" (ember) + "Find Us" (outline)
  - Decorative: monospace "OVEN AT 480°C" stone-grey, bottom-right
  - Framer Motion: stagger entrance
- [ ] **Process Strip** (`src/sections/ProcessStrip.astro`):
  - 3-col horizontal desktop, stacked mobile
  - Each step: large number (Anton, ember) + title (Anton) + description + image
  - Sequential reveal on scroll, 250ms stagger
  - Numbers count-up effect when entering viewport
- [ ] **Signature Pizzas** (`src/sections/SignaturePizzas.astro`):
  - Eyebrow: "FROM THE OVEN"
  - Heading: "The ones we'd order ourselves."
  - 3-card row: pizza photo (warm-paper bg behind), name in Anton, ingredients italic, price in mono
  - Hover: lift + ember shadow + zoom
- [ ] **The Oven** (`src/sections/TheOven.astro`):
  - Full-bleed dark
  - Large oven image with ember overlay
  - Centered Playfair italic: *"Everything passes through here."*
  - Below: short paragraph about oven, temperature, why wood
- [ ] **Reviews** (`src/sections/Reviews.astro`):
  - Heading: "4.9 / 5 from 690+ pizza lovers on Google"
  - 3 review cards on warm-paper bg
- [ ] **Late-night banner** (`src/sections/LateNightBanner.astro`):
  - Full-width ember or tomato bg
  - Marquee: "OPEN TILL 4AM · FIRE STILL GOING ·"
  - Below: copy about supper crowd
- [ ] **Find Us teaser** (`src/sections/FindUsTeaser.astro`):
  - Map preview + today's hours + Get Directions
- [ ] Wire `pages/index.astro`, SEO meta + OG tags

### Phase 4 — Menu Page (`/menu`)

- [ ] **Menu Hero** — dark, headline "The Menu", subhead "Sourdough crust, real ingredients, no shortcuts."
- [ ] **Category Tabs** (`src/components/MenuTabs.tsx`) — React island, sticky, ember underline animated with `layoutId`
- [ ] **Filter chips** — Halal ✓, Vegetarian, Spicy 🔥, Signature (multi-select)
- [ ] **Menu grid** (`src/components/MenuGrid.tsx`):
  - 1 / 2 / 3 col responsive
  - Warm-paper card bg, dark text
  - Pizza name in Anton, ingredients in italic Playfair (comma-separated, smaller), price right-aligned in mono
  - Signature: ember "🔥 SIGNATURE" badge
  - Hover: lift, ember shadow, slight zoom
  - Fade-up stagger on scroll
- [ ] **Antipasti / Drinks** styled the same way for consistency
- [ ] **Order CTA block** at bottom — "Hungry?" + WhatsApp + FoodPanda buttons
- [ ] SEO meta for menu page

### Phase 5 — Story Page (`/story`)

- [ ] **Story Hero** — "It starts with the dough." + subhead about fermentation
- [ ] **The Dough** — 2-col text + photo of dough resting
- [ ] **The Fire** — 2-col reversed, oven and 480°C
- [ ] **The Pizzaiolo** — 2-col, the craft of hand-stretching
- [ ] **The Space** — full-bleed interior carousel
  - Caption: "Built around the oven. Open when others are closing."
- [ ] **Visit Us** — 2-col: Google Maps embed + details (address, hours table with late-night highlighted, phone, WhatsApp, parking note)
- [ ] **Contact form** (`src/components/ContactForm.tsx`):
  - Fields: name, phone/email, message, optional reservation date/time
  - Formspree submit, validation, success/error
- [ ] **Social block** — Instagram (@pizzaiolokl), Facebook
- [ ] SEO meta for story page

### Phase 6 — Animations Polish

- [ ] All scroll reveals: `whileInView` + `viewport={{ once: true, margin: "-50px" }}`
- [ ] Hero ember-glow flicker (CSS animation)
- [ ] Process strip sequential stagger
- [ ] Number count-up using Framer Motion `useMotionValue` + `animate`
- [ ] Marquee in late-night banner (60s infinite)
- [ ] Navbar scroll backdrop blur + bottom hairline
- [ ] Menu tab `layoutId="activeTab"` for underline
- [ ] CTA hover swipe fill
- [ ] `useReducedMotion()` to disable variants
- [ ] Slow 3G test

### Phase 7 — Images & Assets

- [ ] Organize: `pizzas/`, `oven/`, `interior/`, `process/`, `logo/`
- [ ] Astro `<Image>` for all photos, WebP, lazy load (except hero)
- [ ] Hero `<Picture>` with art-directed crops
- [ ] Descriptive alt text everywhere
- [ ] OG image (1200x630): pizza emerging from oven + wordmark
- [ ] Favicon set
- [ ] Subtle paper / wood textures for warm-paper sections
- [ ] **If photos blurry from internet sources:** run through Upscayl 2x first

### Phase 8 — SEO & Schema

- [ ] Per-page meta titles + descriptions (Section 6 copy)
- [ ] OG tags
- [ ] Twitter card tags
- [ ] Canonical URLs
- [ ] JSON-LD `Restaurant` schema:
  - Name, address, phone
  - openingHoursSpecification (verify late-night hours)
  - priceRange "$$"
  - servesCuisine ["Pizza", "Italian", "Sourdough"]
  - aggregateRating (4.9, 690+)
- [ ] `robots.txt` allow all
- [ ] Sitemap via `@astrojs/sitemap`

### Phase 9 — Performance & Accessibility

- [ ] Lighthouse 95+ all categories
- [ ] All images lazy except hero
- [ ] Font-display: swap
- [ ] Marquee `aria-hidden="true"`
- [ ] Color contrast WCAG AA — verify ember on charred-black
- [ ] Keyboard nav on all interactives
- [ ] Icon-only buttons get `aria-label`
- [ ] Visible focus states (ember outline)
- [ ] VoiceOver / NVDA test

### Phase 10 — Deployment

- [ ] Push to GitHub
- [ ] Connect Vercel, configure build
- [ ] Set env vars
- [ ] Test on real iPhone Safari + Android Chrome
- [ ] Custom domain wiring
- [ ] Vercel Analytics on
- [ ] UptimeRobot monitor

### Phase 11 — QA Before Handoff

- [ ] All browsers (iOS Safari, Android Chrome, desktop)
- [ ] WhatsApp opens with pre-filled message
- [ ] Contact form delivers
- [ ] Google Maps embed loads
- [ ] All external links: `target="_blank" rel="noopener"`
- [ ] All prices verified
- [ ] Proofread — no typos, no placeholder
- [ ] 404 page exists
- [ ] 3G throttle test

### Phase 12 — Handoff

- [ ] Client README — change requests, retainer scope, domain renewal
- [ ] Send: live URL, page summary, screenshots, invoice
- [ ] Tag v1.0.0 in Git
- [ ] Add to portfolio as case study

---

## Notes for Claude Code

- Read previous phase output before next phase
- Commit after each phase: `feat(phase-3): home page sections`
- Default mood: earthy, fiery, crafted, late-night, Italian heritage
- This is NOT a chain pizzeria — avoid red-checkered tablecloths, "authentic Italian" clipart, cheesy fonts
- Photography is hot and real, not styled-pretty — embrace char and oil
- 3 static pages, no CMS, no auth
- Placeholder images: artisan wood-fired pizza shots from Unsplash
- **Language rule (strict):** All readable content in English. Italian words (Pizzaiolo, Margherita, Quattro, etc.) stay where they're proper names. Don't insert Italian phrases for "authenticity" — it reads as fake.
- **Late-night identity rule:** Surface "open till [hours]" in nav eyebrow, hero, late-night banner, footer.

---

## Pricing Suggestion

| Item | Price (RM) |
|------|-----------|
| 3-page landing site (MVP) | 2,800 |
| Domain (.com, 1 year) | 60 |
| Hosting (Vercel free) | 0 |
| Google Workspace email (1 user, 1 year) | 120 |
| **One-time total** | **~3,000** |
| Monthly maintenance retainer | 150/month |

Portfolio discount: RM2,200.

**Upsell paths:**
- Online ordering (StoreHub / direct WhatsApp pre-orders): +RM1,500
- Photography session (oven, pizzas, process): +RM400
- Reservation system: +RM800
- Loyalty program (slice card): +RM1,200
- Monthly content support (IG photos + captions): +RM400/month

---

## Pitch Angle For Pizzaiolo

The strongest angle is **craft + ownership**:

> "Pizzaiolo's already got the press — Eat Drink KL featured the Garlic Moon, you've got 4.9 stars and 690 reviews. But all the people who read about you and search you on Google land on Foodpanda or Instagram, not a place that shows the oven, the dough, the craft. The pizza deserves a website that takes itself as seriously as the pizza does."

Works because:
- Honors what they've already achieved
- Specific (Eat Drink KL, the Garlic Moon, 4.9/690)
- Speaks craft language they understand
- Positions you as a craftsman pitching another craftsman

**Bonus angle:**
> "I noticed you share an address with Tiffin 55 — if you're connected, I've also drafted a concept for them. Could be a chance to do both as a package."

Even if unrelated, signals research and maturity.

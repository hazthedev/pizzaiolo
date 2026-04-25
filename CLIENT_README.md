# Pizzaiolo Website — Client Handoff Checklist

## What's Built

A 3-page static website deployed on Vercel:

- **Home** (`/`) — Hero, process, signature pizzas, oven story, reviews, late-night banner, find us
- **Menu** (`/menu`) — Full menu with category tabs, filter chips, and animated grid
- **Story** (`/story`) — Brand story, visit us with map, contact form, social links

## To Complete Before Launch

### 1. Environment Variables

Set these in your Vercel project settings:

```
PUBLIC_WHATSAPP_NUMBER=60XXXXXXXXX   (your WhatsApp business number, no +)
PUBLIC_FORMSPREE_ID=XXXXXXXX         (your Formspree form ID)
```

### 2. Replace Placeholder Images

Current images are high-quality Unsplash placeholders. Replace with your own:

| Location | File / Path | What to Replace With |
|----------|-------------|----------------------|
| Menu items | `src/data/menu.json` → `image` fields | Your own pizza photos (top-down, wood boards) |
| Hero / Oven | `src/sections/TheOven.astro` | Photo of your actual oven |
| Process | `src/sections/ProcessStrip.astro` | Dough, stretching, oven shots |
| Story | `src/pages/story.astro` | Dough resting, oven fire, stretching, interior |
| OG Image | `src/layouts/BaseLayout.astro` → `image` prop | 1200×630 JPG of pizza emerging from oven |

**Image guidelines:**
- Use WebP or JPG, max 800px wide for cards, 1200px for hero/OG
- Keep file sizes under 200KB each
- Name files descriptively: `garlic-moon.jpg`, `oven-interior.jpg`

### 3. Verify Menu Data

Edit `src/data/menu.json`:

- [ ] All pizza names are correct
- [ ] Ingredient lists are accurate
- [ ] Prices match your current menu
- [ ] Categories match your actual menu structure
- [ ] Signature items are marked (`isSignature: true`)
- [ ] Halal / Vegetarian / Spicy tags are correct
- [ ] Add/remove items as needed

### 4. Verify Business Info

Edit `src/data/site.json`:

- [ ] Phone number
- [ ] WhatsApp number
- [ ] Exact operating hours (currently set to 12pm–4am daily)
- [ ] Google Maps embed URL (get from Google Maps → Share → Embed)
- [ ] Google Maps link URL
- [ ] Instagram URL
- [ ] Facebook URL
- [ ] FoodPanda URL

### 5. Reviews

Edit `src/data/reviews.json`:

- [ ] Replace with 3 real Google reviews
- [ ] Update the aggregate rating count in `site.json` if it has changed

### 6. Contact Form

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form
3. Copy the form ID (the part after `f/` in the endpoint URL)
4. Set it as `PUBLIC_FORMSPREE_ID` in Vercel

### 7. SEO

In `src/layouts/BaseLayout.astro`:

- [ ] Update `siteUrl` to your actual domain
- [ ] Update the `image` default to your own OG image

In `astro.config.mjs`:

- [ ] Update `site` to your actual domain

### 8. Favicon

Replace these files in `public/`:

- `favicon.svg` — browser tab icon
- `favicon.ico` — legacy browser fallback
- `apple-touch-icon.png` — iOS home screen icon

### 9. Domain

1. Buy your domain (e.g., pizzaiolo.my)
2. Add it to your Vercel project
3. Update DNS records as instructed by Vercel
4. Update `siteUrl` in BaseLayout and `site` in astro.config

### 10. Legal / Content Review

- [ ] Proofread all copy on all 3 pages
- [ ] Verify no placeholder text remains
- [ ] Ensure prices are current
- [ ] Check all external links work (WhatsApp, FoodPanda, Maps, Instagram, Facebook)

## How to Make Changes

### Update Menu
Edit `src/data/menu.json`, commit, and push. Vercel will auto-deploy.

### Update Text / Copy
Edit the relevant `.astro` file in `src/pages/` or `src/sections/`, commit, and push.

### Update Images
Add new images to `public/images/` (or use external URLs), update the references in the files, commit, and push.

## Tech Stack (for your reference)

- **Astro** — Static site generator
- **Tailwind CSS** — Styling
- **React** — Interactive components (menu filters, contact form)
- **Vercel** — Hosting & deployment
- **Formspree** — Contact form backend

## Post-Launch

- [ ] Submit sitemap to Google Search Console
- [ ] Test WhatsApp button on mobile
- [ ] Test contact form submission
- [ ] Check Google Maps embed loads correctly
- [ ] Verify site looks good on iPhone Safari and Android Chrome

## Support

For changes you can't make yourself, refer to the developer README (`README.md`) or contact your developer.

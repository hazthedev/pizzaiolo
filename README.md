# Pizzaiolo Wangsa Maju — Landing Site

A 3-page landing site for Pizzaiolo Wangsa Maju, a wood-fired sourdough pizzeria in Kuala Lumpur.

## Tech Stack

- **Framework:** Astro 5 + TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (React islands) + CSS animations
- **Deployment:** Vercel (static)
- **Analytics:** Vercel Analytics
- **Forms:** Formspree
- **Icons:** Lucide React / inline SVG

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, process, signature pizzas, oven, reviews, late-night banner, find us |
| Menu | `/menu` | Category tabs, filter chips, full menu grid, order CTAs |
| Story | `/story` | Brand story, dough/fire/pizzaiolo sections, visit us, contact form |

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output is generated to `dist/`.

## Environment Variables

Copy `.env.example` to `.env` and fill in:

```
PUBLIC_WHATSAPP_NUMBER=60123456789
PUBLIC_FORMSPREE_ID=your_formspree_id
```

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Framework preset: Astro
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add environment variables

## Content Updates

- **Menu:** Edit `src/data/menu.json`
- **Reviews:** Edit `src/data/reviews.json`
- **Site info:** Edit `src/data/site.json`
- **Images:** Replace files in `public/images/`

## Image Requirements

Replace placeholder SVGs with real photos:

- `public/images/pizzas/` — top-down pizza shots
- `public/images/oven/` — oven interior, flames
- `public/images/process/` — dough, stretching, baking
- `public/images/interior/` — restaurant atmosphere
- `public/og-image.jpg` — 1200x630 social share image

## License

Proprietary — built for Pizzaiolo Wangsa Maju.

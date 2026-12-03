# DECKLUMA — Premium Presentation Template Marketplace

**Present with intent.**

## Live marketplace

- **Website:** [Browse DeckLuma presentation templates](https://deckluma-marketplace.vercel.app/)
- **Source:** [GitHub repository](https://github.com/as777hk/DECKLUMA)

DECKLUMA is a Premium Minimalism presentation-template storefront and catalogue. The project includes a responsive marketplace interface, 15 seeded products across five collections, product detail pages, a lightweight browser cart, an admin UI preview, and a Python generator for editable PowerPoint decks.

## Collections
- Business & Corporate — 3 products
- Startup & Pitch Deck — 3 products
- Technology & AI — 3 products
- Finance & Analytics — 3 products
- Marketing & Creative — 3 products

Each launch product is specified for 53 slides (795 slides total).

## Stack
- Next.js App Router + TypeScript
- React
- CSS design system, Tailwind configuration
- Lucide React
- Python + python-pptx for editable deck generation

## Run locally
Requires Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Generate PowerPoint products
Requires Python 3.10+, python-pptx and Pillow.

```bash
python -m pip install python-pptx pillow
python scripts/generate_templates.py
```

Generated PPTX files are written to `assets/templates/`. Do not put paid editable PPTX files in the public web root.

## Production status
This repository is the storefront source and product-generation foundation. Before taking real payments or selling downloads, complete:
1. Server-side customer authentication and admin role protection.
2. Database-backed products, orders and customer library.
3. A payment provider that has approved the seller's legal entity and digital-template product category.
4. Private object storage and short-lived download URLs issued only after verified payment.
5. Final legal, privacy, refund and license review.
6. Add rate limiting, monitoring, backups, security headers and analytics.

No live payment credentials or production customer database are included. Never commit `.env.local` or secrets.

## Brand
- Working brand: DECKLUMA (clear domain and trademark availability separately before commercial launch)
- Direction: Premium Minimalism
- Palette: Ink `#171717`, Ivory `#F5F2EC`, Sand `#C5A77B`, Stone `#89877F`, Mist `#DCD8CF`
- Typography: Manrope / DM Sans / DM Serif Display
- Tagline: Present with intent.

See `BRAND-GUIDELINES.md` and `PRODUCTION-SETUP.md` for more details.

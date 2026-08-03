# Yasin Ahmed — Premium Portfolio

Production-ready HTML/CSS/JS portfolio engineered for recruiters, hiring managers, founders, and international clients.

## Quick start

Open `index.html` in a browser, or serve locally:

```bash
# Python
python -m http.server 5173

# Node
npx serve .
```

Then visit `http://localhost:5173`.

## Structure

```
yasin-portfolio/
├── index.html                 # Full marketing + portfolio page
├── css/styles.css             # Design system + all components
├── js/main.js                 # Theme, motion, filters, form, cursor
├── case-studies/              # Deep case study pages
├── robots.txt
├── sitemap.xml
├── DESIGN-SYSTEM.md           # Tokens, IA, motion, a11y, SEO checklists
└── README.md
```

## Features

- Dark / light mode with persistence
- 18 portfolio sections with professional copy inferred from Behance, GitHub, LinkedIn
- 6 detailed case studies
- Scroll reveal, magnetic buttons, custom cursor (fine pointers)
- Project + Behance filtering
- Semantic HTML, Schema.org Person JSON-LD, Open Graph, Twitter cards
- Responsive layout (mobile → desktop)
- WCAG-minded focus states and skip link

## Replace before publish

Search the codebase for **`Replace with your information.`** and update:

1. Professional photo in hero
2. Email address (contact + mailto in `js/main.js`)
3. Résumé PDF path
4. Confidential metrics (users impacted, revenue, conversion)
5. Extra testimonials
6. Canonical / sitemap domain if deploying elsewhere
7. Contribution graph embed

## Sources analyzed

- https://github.com/yasinahmeduiux
- https://www.behance.net/yasinahmeduiux
- https://yasinahmeduiux.figma.site/
- Public LinkedIn profile signals (experience, teaching, certifications)

## Deploy

Works on any static host: Vercel, Netlify, GitHub Pages, Cloudflare Pages.

Update `canonical`, `sitemap.xml`, and `robots.txt` URLs to your production domain.

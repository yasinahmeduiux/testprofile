# Design System, IA & Delivery Spec

## Brand personality

Modern · Minimal · Premium · Professional · Elegant · Confident · Technology-focused · Product mindset · Clean whitespace · Luxury restraint

## Color system

| Token | Value | Usage |
| --- | --- | --- |
| Primary | `#2563EB` | CTAs, links, focus |
| Accent | `#06B6D4` | Highlights, secondary emphasis |
| Secondary | `#7C3AED` | Gradients, rare accents |
| Success | `#22C55E` | Availability, positive |
| Warning | `#F59E0B` | Placeholder notices |
| Error | `#EF4444` | Errors |
| Neutrals | Slate scale | Surfaces, text, borders |

Light/dark themes swap surface/text tokens while brand hues remain stable. Contrast targets WCAG AA for text on surfaces.

## Typography system

- **Display:** Outfit (headlines, logo, stats)
- **Body:** Manrope (UI copy, paragraphs)
- **Mono:** IBM Plex Mono (process numbers, tech glyphs)

Type scale uses fluid `clamp()` from xs → 5xl. Tracking tightens on large display sizes (−0.03em to −0.045em).

## Spacing system

8-point scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.  
Section vertical rhythm: `clamp(4.5rem, 8vw, 7.5rem)`.  
Container: 72rem (default), 80rem (wide).

## Radius & elevation

- Radius: sm 8 → 2xl 28 → full pills for CTAs/chips
- Shadows: soft sm/md/lg + brand glow on hover elevation
- Glass: blur 16px on header/floating cards only

## Icon system

- Inline SVG for theme/menu controls
- Monogram glyphs for tech/experience cards
- Keep stroke icons at 18–20px, 2px stroke
- Prefer text monograms over emoji in production; location chip may use a simple SVG replacement

## Component hierarchy

```
App
├── SkipLink
├── PageLoader
├── Cursor (desktop)
├── SiteHeader (Logo, Nav, ThemeToggle, Menu)
├── Main
│   ├── Hero
│   ├── TrustedBy
│   ├── About + Values
│   ├── Statistics
│   ├── FeaturedProjects (Filters, ProjectCard)
│   ├── DesignProcess (ProcessStep)
│   ├── Skills (SkillGroup)
│   ├── DesignSystemExperience
│   ├── DevelopmentExperience
│   ├── ExperienceTimeline
│   ├── Testimonials
│   ├── Certifications
│   ├── TechStack
│   ├── GitHubSection
│   ├── BehanceGallery
│   ├── Blog
│   └── Contact (Info + Form)
└── Footer
CaseStudyTemplate
├── CSHero + Meta
└── CSContent (sections)
```

## Information architecture / Sitemap

```
/ (Home — single page anchors)
  #top Hero
  #about About
  #stats Statistics
  #projects Featured Projects
  #process Design Process
  #skills Skills
  #design-systems Design System Experience
  #development Development Experience
  #experience Timeline
  #testimonials Testimonials
  #certifications Certifications
  #tech Tech Stack
  #github GitHub
  #behance Behance Gallery
  #blog Blog
  #contact Contact
/case-studies/orbit-design-system.html
/case-studies/ai-project-management.html
/case-studies/crypto-trading.html
/case-studies/home-cleaning.html
/case-studies/jersey-addicts.html
/case-studies/greenkpi.html
```

## Responsive layout plan

| Breakpoint | Behavior |
| --- | --- |
| <640 | Single column, masonry 1-col, stacked hero |
| 640–899 | 2-col projects/stats/certs, masonry 2-col |
| 900–1099 | Hero 2-col, about 2-col, github 2-col |
| ≥1100 | Process 4-col, tech 6-col, full nav |

## Motion specification

| Motion | Spec |
| --- | --- |
| Page load | Loader mark pulse → fade out 500ms |
| Scroll reveal | translateY 28px → 0, opacity 0→1, 700ms ease-out, staggered delays |
| Hover cards | translateY −4px + shadow elevation 300ms |
| Magnetic buttons | pointer-follow translate ≤18–22% of delta |
| Floating hero chips | 5s float loop |
| Theme toggle | instant token swap |
| Custom cursor | dot immediate, ring lerp 0.18 |
| Reduced motion | animations/transitions effectively disabled |

Framer Motion was requested; this static site implements equivalent motion with CSS + Intersection Observer for zero-build performance. Upgrade path: mount React/Next later and map these tokens 1:1 to Framer Motion variants.

## SEO content

- **Title:** Yasin Ahmed — Product Designer & Design Systems Specialist
- **Description:** Product Designer specializing in design systems, end-to-end UX, and AI-assisted product design. Grameenphone + GreenKPI. Dhaka · global remote.
- **Keywords:** Product Designer, UX, Design Systems, Figma, Grameenphone, portfolio, Dhaka
- Open Graph + Twitter cards included
- Schema.org `Person` JSON-LD included
- robots.txt + sitemap.xml included

## Accessibility checklist

- [x] Skip link
- [x] Semantic landmarks (header/nav/main/footer/sections)
- [x] Focus-visible outlines
- [x] Button labels (aria-label on icon buttons)
- [x] Form labels associated with inputs
- [x] Color contrast AA for primary text pairs
- [x] Reduced motion support
- [ ] Replace photo alt text when real image added
- [ ] Verify all external links have discernible names
- [ ] Run axe/Lighthouse accessibility audit on deploy URL

## Performance checklist

- [x] No heavy framework runtime
- [x] Deferred JS
- [x] Font preconnect + display=swap
- [x] CSS single file, no unused framework
- [x] Lazy opportunity: add `loading="lazy"` on future images
- [ ] Compress/optimize real photos (AVIF/WebP)
- [ ] Host fonts locally for perfect Lighthouse if desired
- [ ] Cache headers on static host
- [ ] Run Lighthouse: Performance / SEO / Best Practices / A11y

Target: 100 Lighthouse after real images are optimized and third-party font strategy is finalized.

# Claude Code — Project Rules for Sadril Portfolio

## Project Goal

Build a modern, responsive portfolio website for Sadril Hossain, a UI/UX Designer, based on the provided content file, design ideas, and inspiration reference.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Plus Jakarta Sans (Google Font)

## Folder Structure

```
sadril-portfolio/
├── app/
│   ├── globals.css          # Design system tokens & global styles
│   ├── layout.tsx           # Root layout with font & metadata
│   └── page.tsx             # Main page — imports all sections
├── components/
│   ├── sections/            # One file per page section
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/                  # Reusable UI components (buttons, cards, etc.)
├── public/
│   └── images/              # All project images
└── .claude/
    ├── content.md           # Full website content
    └── skills/
        └── section-designer.md  # Section design skill
```

## File Rules

- Use a clean Next.js App Router structure.
- Each page section = one file in `components/sections/`.
- Reusable UI elements go in `components/ui/`.
- Store images inside `/public/images`.
- Global styles and design tokens live in `/app/globals.css`.
- Use Tailwind CSS for all styling.
- Do not write unnecessary custom CSS.

## Design System

**Font:** Plus Jakarta Sans (Google Font)
- Headings: weight 800 (extrabold) — large, tight line-height (1.05), tracking-tight
- Subheadings: weight 700 (bold)
- Body: weight 400–500, relaxed line-height
- Labels / badges: weight 500–600, small size
- Inspired by: bold geometric sans-serif style seen in premium SaaS (Lemon Squeezy reference)

**Colors:**
- Red: `#e0304e`
- Blue: `#2563eb`
- Purple: `#7c3aed`

**Gradients:**
- Primary: `135deg, #e0304e → #7c3aed → #2563eb`
- Text: `135deg, #e0304e → #a855f7 → #3b82f6`
- Accent: `135deg, #e0304e → #7c3aed`

**Background:** Dark — `#060610` (primary), `#0c0c1e` (secondary), `#0f0f20` (cards)

**CSS Utilities (defined in globals.css):**
- `.gradient-text` — gradient text fill
- `.gradient-bg` — gradient background
- `.gradient-border` — gradient border via pseudo-element
- `.glow-purple`, `.glow-red` — glow box-shadow effects

## Content Rules

- Follow `.claude/content.md` section by section.
- Do not skip, rewrite, or remove content without asking.
- Improve wording only when needed for clarity and professionalism.

## Design Inspiration

Typography and layout direction from: https://godly.website/website/lemon-squeezy-122

Use for: typography feeling, layout rhythm, spacing, premium visual balance.
Do not copy exactly.

## Website Style

Modern · Clean · Premium · Professional · Creative · Portfolio-focused

## Responsive Rules

Every section must be fully responsive:
- Desktop (1280px+)
- Tablet (768px–1279px)
- Mobile (< 768px)

## Working Rules

- Build section by section — one at a time.
- Before coding, briefly explain the design plan.
- Do not overwrite existing sections without asking.
- After each section, wait for feedback before continuing.
- Use clean component naming (PascalCase).
- Keep code scalable and easy to edit.

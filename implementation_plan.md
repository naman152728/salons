# Luxury Bridal Makeup Website — Implementation Plan

A cinematic, editorial luxury bridal beauty experience inspired by Dior Beauty, Charlotte Tilbury, and Sabyasachi. The site should feel like a **luxury bridal cinema** — emotional, elegant, feminine, and premium — NOT a generic salon website.

---

## User Review Required

> [!IMPORTANT]
> **A few key decisions need your input before we start building:**
> 1. **Brand Name** — What is the studio/artist's name? (e.g., "Priya Arora Bridal Studio", "House of Beauty", etc.)
> 2. **Artist Name & Story** — Who is the founder? Any details for the "About the Artist" page?
> 3. **Location** — City/cities where the artist operates (important for local SEO and destination wedding copy).
> 4. **Contact Details** — WhatsApp number, email, Instagram handle?
> 5. **Admin Dashboard** — Do you want a full admin dashboard with CMS in this phase, or just the frontend first?
> 6. **Booking System** — Calendly integration, or a custom inquiry form for now?

> [!WARNING]
> This is a **large-scale Next.js project** with GSAP + Framer Motion + Canvas animations. Building the full system (frontend + admin + CMS) will take multiple sessions. I recommend we **start with the complete frontend** (all pages, animations, UI) first, then layer in the admin/CMS.

---

## Open Questions

> [!IMPORTANT]
> - Should I use placeholder brand name **"Aria Bridal Studio"** and placeholder content until you provide real details?
> - Do you want the **Before/After slider** to use real photos, or generated placeholder images?
> - Should the **Lookbook / Gallery** be a masonry grid or a full-screen cinematic scroll?

---

## Proposed Changes

### Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion + GSAP + HTML5 Canvas (for hero particle system)
- **Fonts**: Cormorant Garamond + Playfair Display (headings) + Inter / Manrope (body) via Google Fonts
- **Icons**: Lucide React
- **Directory**: `d:\Freelancing\Salons`

---

### Color System
| Token | Value | Usage |
|---|---|---|
| `background` | `#120C0A` | Main dark bg |
| `surface` | `#1B1411` | Cards, panels |
| `surface-2` | `#241816` | Elevated surfaces |
| `gold` | `#D4AF37` | Primary accent |
| `gold-light` | `#E6C77A` | Hover states |
| `champagne` | `#F6EEE7` | Text on dark |
| `cream` | `#EADCCF` | Secondary text |
| `rose` | `#C89B9B` | Feminine accent |
| `rose-2` | `#D8B4A0` | Soft highlights |
| `brown` | `#3A2724` | Deep contrast |

---

### Project Structure

```
d:\Freelancing\Salons\
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout, fonts, metadata
│   │   ├── page.tsx             # Homepage (all sections)
│   │   ├── about/page.tsx       # About the Artist
│   │   ├── services/page.tsx    # All services + packages
│   │   ├── lookbook/page.tsx    # Bridal Lookbook / Portfolio
│   │   ├── experience/page.tsx  # The Bridal Experience
│   │   ├── destination/page.tsx # Destination Weddings
│   │   └── contact/page.tsx     # Reserve Consultation
│   ├── components/
│   │   ├── Navbar.tsx           # Glassmorphism floating navbar
│   │   ├── Footer.tsx           # Luxury footer
│   │   ├── HeroCanvas.tsx       # Canvas particle animation
│   │   ├── ScrollReveal.tsx     # Framer Motion reveal wrapper
│   │   ├── BeforeAfterSlider.tsx # Drag transformation slider
│   │   ├── GoldParticles.tsx    # Floating gold shimmer effect
│   │   ├── TestimonialCard.tsx  # Luxury bride review cards
│   │   ├── ServiceCard.tsx      # Glassmorphism service cards
│   │   ├── LookbookGrid.tsx     # Masonry cinematic gallery
│   │   └── WhatsAppCTA.tsx      # Floating WhatsApp button
│   └── lib/
│       └── utils.ts
```

---

### Page-by-Page Breakdown

#### [NEW] Homepage (`page.tsx`)
- **Section 1 — Hero**: Canvas-based gold particle system, "Luxury Bridal Beauty Crafted for Timeless Weddings", scroll-triggered cinematic reveal, champagne CTA glow button
- **Section 2 — Featured Brides**: Editorial horizontal scroll showcase with parallax
- **Section 3 — Signature Services**: Glassmorphism cards with hover gold border glow (6 core services)
- **Section 4 — Bridal Experience**: Cinematic storytelling section with timeline
- **Section 5 — Premium Products**: Charlotte Tilbury / Dior / MAC / Huda Beauty logos
- **Section 6 — Before & After**: Drag-to-reveal transformation slider
- **Section 7 — Testimonials**: Luxury bride reviews with cinematic quote styling
- **Section 8 — Availability Badge**: "Only X wedding dates left this month" urgency element
- **Section 9 — Consultation CTA**: "Begin Your Bridal Journey" with warm gold glow

#### [NEW] Navbar
- Glassmorphism floating navbar with backdrop blur
- Logo in Cormorant Garamond
- Gold underline hover effects
- Mobile hamburger with overlay menu

#### [NEW] HeroCanvas
- HTML5 Canvas with floating gold dust particles
- GSAP-driven slow scroll parallax
- Cinematic text reveal on load

#### [NEW] All other pages
- About, Services, Lookbook, Experience, Destination Weddings, Contact — all matching the luxury design system

---

## Verification Plan

### Automated Tests
- `npm run build` — ensure no TypeScript/build errors
- Launch dev server with `npm run dev`, open browser to verify

### Manual Verification
- Hero Canvas animation renders gold particles
- Scroll reveals trigger smoothly
- Before/After slider works on drag
- WhatsApp float button visible on all pages
- Glassmorphism cards render with blur correctly
- Mobile responsive layout check
- All page routes accessible

---

## Phasing

| Phase | Scope |
|---|---|
| **Phase 1** (this session) | Full frontend — all 7 pages, all animations, all UI components |
| **Phase 2** (future) | Admin Dashboard + CMS (Sanity/Payload) |
| **Phase 3** (future) | Booking system + WhatsApp API + Lead CRM |

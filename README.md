# ABHISARGA 2027 — Retro & Indian Cinema

Official-style cinematic web experience for **ABHISARGA 2027**, the annual techno-cultural fest of the **Indian Institute of Information Technology Sri City (IIIT Sri City)**.

- **Theme:** Retro & Indian Cinema
- **Dates:** March 11–13, 2027
- **Location:** IIIT Sri City, Andhra Pradesh, India

---

## Highlights & Interactive Features

- **3-Scene Torch & Vintage Camera Intro** — Pitch-black opening where your cursor/touch acts as a glowing torch to discover and click the vintage 35mm cinema camera, triggering a GSAP lens flash and volumetric left-to-right light beam reveal (with typewriter-to-corner hint, `Skip Intro`, `Replay Intro`, and `sessionStorage` persistence).
- **Custom Smart Animated Phoenix Loader** — 9 seamlessly looped transparent frames extracted from the Abhisarga phoenix artwork, displayed on a deep burgundy `#4B0714` screen only when loading exceeds 2 seconds.
- **3D Cursor Parallax Hero** — Custom cinema auditorium backdrop with burgundy/gold grading, spring-based 3D parallax, golden cursor glow, and transparent phoenix emblem perched beside the centered `ABHISARGA` title.
- **Pro Shows Headliner Showcase** — Asymmetric 3-day vertical movie-poster layout (`DAY 01 — MAR 11`, `DAY 02 — MAR 12`, `DAY 03 — MAR 13`) with vintage ticket day selector, cursor-following golden spotlight, and integration-ready Instagram links.
- **Featured Photos Studio Wall** — Authentic Abhisarga ’26 moments displayed as tilted Polaroids hanging from a golden wire grid with twinkling fairy lights, wooden clips, binder clips, handwritten notes, and a full-screen lightbox viewer.
- **The Three-Day Screenplay Timeline** — Photorealistic rotating brushed-gold 35mm film reel with an unrolling backlit amber celluloid filmstrip synchronized tightly to scroll progress, chapter selectors, and parallel branch slots.
- **Sponsors & Official Brochure** — Animated 35mm filmstrip sponsor marquee with official logos, exact brochure sponsorship tiers (`₹25L`–`₹3L`), interactive 17-row benefits matrix, and downloadable PDF brochure (`/brochure/abhisarga-2027-brochure.pdf`).
- **Complete Multi-Page App Router Site** — `/`, `/about`, `/events`, `/sponsors`, `/archive`, `/merchandise` (with 3D showcase & cart drawer), `/hackathon`, `/members`, `/faq`, and `/contact`.
- **Global Cinema Polish** — Golden scroll progress reel, smooth page transitions, reusable 3D tilt cards, interactive hinged clapperboard dividers, custom cursor spotlight, and user-controlled projector ambience toggle.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion & GSAP (ScrollTrigger)
- **Icons:** Lucide React
- **Fonts:** `Alfa Slab One`, `Cinzel Decorative`, `Playfair Display`, `Caveat`, `Plus Jakarta Sans`

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Type Check

```bash
npx tsc --noEmit
npm run build
npm start
```

> **Windows PowerShell Note:** If script execution is disabled (`npm.ps1`), prefix commands with `cmd /c` (e.g., `cmd /c npm run dev`).

---

## Project Structure

```text
├── public/
│   ├── assets/                 # Phoenix transparent frames, realistic reel, backdrops
│   ├── brochure/               # Official Abhisarga 2027 Sponsorship Brochure PDF
│   └── images/
│       ├── abhisarga26/        # Real cropped Abhisarga '26 photography
│       ├── cinematic/          # Custom cinema studio environments + ASSET_MANIFEST.md
│       └── logos/              # IIIT Sri City & sponsor logos
└── src/
    ├── app/                    # All App Router pages & loading boundary
    ├── components/             # Shared UI, loaders, nav, footer & home sections
    ├── context/                # Global smart 2s-delay LoadingProvider
    ├── data/                   # Centralized content (events, proShows, screenplay, sponsors)
    └── types/                  # TypeScript interfaces
```

---

## Updating Content

- **Fest data, events, photos, sponsors, team, merch, archive & FAQs:** `src/data/abhisarga.ts`
- **Pro Shows headliners & Instagram links:** `src/data/proShows.ts`
- **Three-Day Screenplay schedule:** `src/data/screenplay.ts`
- **Placeholder policy:** All unconfirmed 2027 event names, schedules, venues, performers, and Instagram handles are clearly marked as sample/TBA data for easy replacement.

---

## Deployment

Deploy directly to [Vercel](https://vercel.com/) by importing the GitHub repository — no extra build configuration is required.

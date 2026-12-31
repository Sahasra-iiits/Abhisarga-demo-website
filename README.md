# ABHISARGA 2027 — Retro Indian Cinema

> The annual techno-cultural festival of **IIIT Sri City**, reimagined as an interactive Retro Indian Cinema × 80s Technology experience.

## Recent Changes

Pinned the Hero 3-act Phoenix scroll reveal (`01–15` slow, `15–20` fast) with a second `RETRO & INDIAN CINEMA` crest, live frame counter, and cue-dot; removed the black bottom band, Timeline portal, and duplicate scroll bar; made About film strips smooth scroll-independent marquees; and compressed assets by ~3.57 MB (-86% JPEGs) with Next.js dynamic imports, WebP/AVIF, caching headers, and trimmed font weights.

## ✦ Latest Creative & Technical Implementation

This update significantly expands the existing Abhisarga website from a highly animated festival site into a more immersive **interactive cinematic world**. The focus was on introducing physical objects, spatial depth, cinematic transitions, scroll-driven scenes, and meaningful component transformations rather than simply adding small hover animations.

### 🎬 Hero & Opening Experience

- Upgraded the `PhoenixLoader → HeroSection` flow into a continuous cinematic opening.
- Added vintage 35mm camera, brass/film elements, dust particles and cinematic framing.
- Added scroll-driven multi-depth theatre camera movement.
- Added Z-depth `ABHISARGA` typography animation/explosion.
- Added Phoenix flight sequence with multi-frame wing animation.
- Added golden Phoenix feather/film-fragment burst that converges into the spotlight.
- Connected the intro completion state with the Hero using `abhisarga:intro-complete`.

### 🎟️ Physical Golden Ticket

- Reworked the Golden Ticket into an interactive physical object.
- Added pointer-based 3D tilt and drag interaction.
- Added spring-like movement and settling.
- Added dynamic contact shadows and metallic/specular foil movement.
- Added detachable ticket stub interaction.
- Added perforation-based ticket tearing.
- Added a vertical projector-light portal revealed behind the torn ticket.
- Added hidden spinning 35mm reel behind the ticket.
- Added scroll-reactive opposing film strips.

### 🎞️ Film & Cinematic Motion System

- Added reusable cinema motion utilities through `useCinemaMotion.ts`.
- Added `usePrefersReducedMotion()`.
- Added `useIsFinePointer()`.
- Added `useSmoothScrollVelocity()`.
- Added scroll-velocity-based film movement.
- Added reusable cinematic lighting/film systems.
- Added global 35mm film HUD and film-spine visuals.
- Added reusable film-burn transition effects.
- Added destination-aware film-leader route transitions.

### 🎥 Timeline & Projector

- Reworked the Timeline into a physical 35mm film mechanism.
- Added scroll-driven reel rotation and film unrolling.
- Added sequential event-frame illumination.
- Added mechanical projector-gate styling.
- Added expanding projected-frame portal at the end of the timeline.
- Connected the projected frame visually into the Sponsors experience.

### 🎞️ Box-Office Statistics

- Added a machined-gold 35mm reel to the statistics section.
- Added reel acceleration and film-shard burst.
- Added ticket/stat frames launching from the reel.
- Added overshoot and collision-style settling.
- Integrated the cinematic entrance with the existing statistic counters.

### 🎭 Featured Events

- Added theatre-style follow-spotlight behaviour.
- Active festival days control the spotlight focus.
- Non-active headliners are visually dimmed.
- Added cinematic backstage-pass presentation for featured events.

### 🎬 Events Page

- Reworked the Events page into a full-bleed cinematic movie-poster wall.
- Added alternating widescreen poster composition.
- Added cursor-reactive 3D perspective.
- Added golden spotlight sweeps.
- Added brass corner-pin details.
- Added ambient poster/background transitions.
- Added Technical / Non-Technical classification.
- Added 35mm film-splice transition when switching categories.

### 💥 Event Premiere Interaction

- Added cinematic poster-to-dossier transition.
- Added radial shockwave.
- Added flash bloom.
- Added film shards, ribbons and sparks.
- Added spring/overshoot entrance animation.
- Added interactive 3D dossier tilt.
- Added previous/next event navigation.
- Added `Esc` close behaviour.

### 💡 Sponsor Marquee

- Reworked the Sponsor section into a 3D rotating cinema marquee.
- Added curved/cylindrical sponsor arrangement.
- Added hover-based Z-depth focus.
- Hovered sponsors move toward the viewer while surrounding sponsors recede.
- Added orbit pause on interaction.
- Added synchronized 35mm reels.
- Added incandescent chasing bulb rails.
- Added cinematic sponsor signage.
- Added sponsorship tier and benefits presentation alongside the marquee.

### 📜 FAQ

- Reworked FAQ into a physical archive/trunk experience.
- Added 3D hinged trunk.
- Added wax-sealed envelopes.
- Added fracture/crack animation.
- Added envelope flap and hinge animation.
- Added tri-fold paper unfolding.
- Added archival ink-reveal effect.
- Added pointer-reactive 3D letter interaction.

### 🕰️ Archive

- Reworked Archive into a cinematic time-machine experience.
- Added brass reel/shutter transition between editions.
- Added edition-specific visual treatment.
- Added changes to colour grading, vignette and archival atmosphere.
- Added floating archival props.
- Added darkroom-inspired photo presentation.
- Added sepia-to-colour photo development effect.
- Added interactive photo lightbox behaviour.

### 📡 Contact

- Reworked Contact into a backstage production communication desk.
- Added Official Switchboard presentation.
- Added vintage Production Telegram form.
- Added live form states:
  `STANDBY → COMPOSING → READY TO SEAL → DISPATCHED`
- Added animated red rubber-stamp submission effect.
- Preserved functional `mailto:` dispatch behaviour.

### 🖥️ Hackathon

- Added dedicated 1980s CRT visual treatment.
- Added phosphor-style interface.
- Added scanlines.
- Added sequential boot telemetry.
- Added hardware-inspired modules.
- Added previous-edition tape-cartridge visuals.

### 🎭 Members

- Reworked Members into a Cast & Crew screen-test gallery.
- Added cinematic headshot wall.
- Added `CAST 01...` identifiers.
- Added subtle 3D photo tilt.
- Added photo-development colourisation.
- Added spotlight focus and surrounding-card dimming.

### 🖱️ Custom Cursor

- Upgraded the custom cursor into a four-state cinematic interaction system:
  - `default`
  - `interactive`
  - `drag`
  - `lens`
- Added viewfinder-style lens brackets.
- Added GPU-smoothed cursor movement.
- Disabled pointer-specific behaviour on touch devices.

### 🎞️ Global Route Transitions

Added destination-aware cinematic route transitions:

- Burgundy film for standard routes.
- CRT phosphor treatment for `/hackathon`.
- Sepia/archive treatment for `/archive`.
- Projected-frame settling for cinematic routes.

### 🎬 Footer / Ending Credits

- Added a cinematic `THE END` sequence.
- Added scroll-driven projector-beam shutdown.
- Added narrowing light effect.
- Added final Phoenix silhouette.
- Added final Abhisarga mark.

---

## ✦ Shared Systems Added

### `src/hooks/useCinemaMotion.ts`

Provides reusable motion utilities:

```text
usePrefersReducedMotion()
useIsFinePointer()
useSmoothScrollVelocity()
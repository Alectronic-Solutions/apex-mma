@AGENTS.md
# APEX MMA — SYSTEM CONSTITUTION

## 1. AESTHETIC & VISUAL ARCHITECTURE (Brutalist Athleticism)
- **Vibe:** World-class martial arts academy. Intimidatingly clean, respectful, disciplined, and premium. Zero cheesy graphic overlays.
- **Palette (Tailwind v4 Dark Mode Natively):**
  - Background: `#09090B` (Deep Obsidian / Zinc 950)
  - Surface/Containers: `#18181B` (Asphalt / Zinc 900)
  - Primary Typography: `#FAFAFA` (Crisp Off-White)
  - Muted Data/Times: `#A1A1AA` (Zinc 400)
  - High-Intent Conversion Accent: `#EF4444` (Championship Crimson — strictly reserved for Free Trial triggers)
- **Typography:** 
  - Headings: Ultra-heavy, condensed, uppercase sans-serif (`font-black tracking-tighter uppercase`).
  - Timetables & Fight Lineages: Strict monospace for times, weight classes, and instructor credentials.
- **Borders & Grid:** Raw `1px solid #27272A`. Zero rounded corners larger than `2px`. Pure structural tension.

## 2. THE +40% CONVERSION ENGINE (Core Modules)
- **Frictionless Free Trial Flow (`FreeTrialModal.tsx`):** 
  - Must be a multi-step micro-triage flow: Step 1: Select Discipline (Brazilian Jiu-Jitsu, Muay Thai, MMA, Wrestling). Step 2: Experience Level (Total Beginner vs. Experienced). Step 3: Name & Phone Number. 
  - Keep form fields to an absolute minimum. No password creation.
- **Interactive Timetable Matrix (`ClassSchedule.tsx`):**
  - Filterable tabs by Discipline, Day of the week, and Class Type (Fundamentals, Sparring, All Levels).
  - Must display exact start/end times in Monospace, instructor name, and a direct `[ BOOK TRIAL ]` micro-button on every single class slot.
- **Instructor Lineage Cards (`Coaches.tsx`):** Highlight legitimate combat credentials (e.g., *3rd Degree BJJ Black Belt under Renzo Gracie*, *Former Lumpinee Stadium Contender*).

## 3. ANTI-SLOP COPY & SEO LAWS
- **Banned Copy:** "Unleash your inner warrior", "Get in the best shape of your life", "Join the elite", "Crush your goals".
- **Approved Tone:** Factual, welcoming to beginners, ego-free, technically precise. (e.g., "Structured curriculum for all levels.", "No ego on the mats.", "Clean, hospital-grade sanitized tatami.")
- **Local SEO:** Inject JSON-LD schema for `ExerciseGym` and `SportsActivityLocation`, explicitly defining geo-coordinates, parking availability, martial arts styles taught, and free trial pricing structure ($0.00).

## The opening video

`src/components/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.

## Forms, chat and security

Asked for by Alec on January 1, 2027. These replace anything older in this file about FormSubmit or other form services.

- Every form ends in `sayThanks()` (`src/components/ThankYou.tsx`): a window that says "Thank you" and how to reach Alec. Nothing is sent or saved, and no form has an `action`.
- The chat opens from a plain text link on a tab at the bottom right, and from "Ask a question" in the footer (`data-ask`). `useAskTab.ts` keeps the tab on top of the phone bar (`data-action-bar`) and hides it while the footer link is on screen.
- `scripts/secure.mjs` runs after every build. It gives each page its own Content-Security-Policy and writes `out/_headers`. Inline event handlers and scripts from other sites will not run. Keep `npm audit` at 0.
- Accessibility target: WCAG 2.2 AA. Windows over the page use a native `<dialog>` or `useModal`.

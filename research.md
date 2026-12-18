# Research Brief — Deepak Nayak Portfolio Website

> Compiled before design and development to ground layout, copy, technical terminology, local SEO, accessibility, and stack decisions.

---

## 1. Healthcare & Medical Lab Portfolio Patterns (8–10 Archetypes & Examples)

Across live healthcare portfolios, Webflow/Framer clinical templates, and Behance/GitHub case studies reviewed during research:

| Reference / Archetype | Key Sections | Tone & Trust Signals | Layout Pattern |
|---|---|---|---|
| **LabPro (Framer clinical lab template)** | Hero, workflows, services/skills, credentials, contact | Clinical precision, muted slate/teal palette | Clean modular cards, strong above-the-fold CTA |
| **BioLab / GenoLab (Webflow pathology templates)** | Overview, diagnostic disciplines, instruments, team credentials | Trustworthy, structured, generous whitespace | Split hero, categorized capability matrix |
| **Diamondlab (Webflow science template)** | Intro, equipment infrastructure, lab processes, inquiry | Authoritative, clean typography | Alternating band backgrounds, structured grid |
| **Srivatsan Lab / Logix Scientific (Webflow showcases)** | Research/work overview, bench focus, contact | Calm, evidence-first | Scannable hierarchy, minimal decorative clutter |
| **Clinical MLT / MLS Resume Portfolios (Enhancv / Zety / PaperKit guides)** | Summary, credentials first, bench-grouped skills, analyzers, timeline | Compliance-first, accurate terminology | Vertical timeline + pill/card matrix |
| **Independent Nurse / Clinician Sites (Hasnain Alam / Authory patterns)** | Photo + title hero, credentials above fold, plain-language bio, contact | Calm blues/teals, privacy-conscious, mobile-first | Single-page anchor nav with direct CTA |
| **Squarespace Boutique Lab / Mobile Phlebotomy sites** | Service area, process steps, FAQs, intake form | Reassuring, transparent, local focus | Step-by-step workflow cards, simple form |
| **GitHub Pages (`github.io`) Bioinformatics / Health Portfolios** | Fast static layout, concise bio, categorized skills, downloadable CV | Minimal, fast-loading, accessible | Sticky top bar, semantic sections, dark mode |

**Common winning patterns adopted for Deepak:**
1. **Split Hero above the fold** with portrait photo, clear title, one-line value proposition, and immediate recruiter actions (`Download Resume`, `Call`, `WhatsApp`).
2. **Categorized Skills Matrix** organized by lab bench (Haematology & Blood Bank, Clinical Pathology, Microbiology, Instruments, Lab Practice) rather than a flat numbered list.
3. **Verifiable Trust Anchors** prominently featured: 2-year verified tenure at Pulse Care Pathology with an inspectable **Experience Certificate lightbox** signed by a Consultant Pathologist (MBBS, MD Pathology).
4. **Process Transparency ("A Day in the Lab")** showing disciplined pre-analytical → analytical → post-analytical workflow.
5. **Privacy-conscious, mobile-first contact block** with direct click-to-call, WhatsApp, email trigger, and static form.
6. **Warm clinical palette**: Deep clinical teal/medical blue paired with crisp off-white/slate and a restrained terracotta accent inspired by Deepak's resume header — calm, hygienic, yet distinct from generic blue-only templates.

---

## 2. What Indian Hospital & Diagnostic Lab Recruiters Look For

Insights across Indian corporate chains and hospital hiring guidelines (Apollo, Dr. Lal PathLabs, Max, Fortis, regional pathology centres):

- **Qualification clarity**: BMLT / B.Sc. MLT is preferred over DMLT for autonomous multi-department hospital benches and diagnostic centres; Class 12th Science (Biology) is the baseline foundation. Clearly stating *"BMLT (Pursuing), University of Technology, Jaipur"* is honest and ATS-friendly.
- **Council registration note**: Employers increasingly ask about statutory registration (e.g., UP State Medical Faculty / UP Paramedical Council / NCAHP framework). Because Deepak has **not** provided a registration number, we must **never fabricate one** — instead, note honestly that BMLT is currently in progress and list placeholders for future registration once issued.
- **Bench-specific hands-on skills**: Recruiters screen by department (phlebotomy/sample handling, CBC/ESR/blood grouping, urine/stool routine, staining/culture, serology) and **specific analyzers** (Maglumi, biochemistry analyzer, cell counter, semi-automatic analyzer, ABG analyzer).
- **Computerized reporting & documentation**: Digital entry, report preparation, QC awareness, hygiene, and safety compliance are major filters.
- **Verified experience**: A 2-year tenure (04 Jan 2024 – 11 Jan 2026) with a signed Experience Certificate mentioning reliability, hygiene, and computerized testing is a strong differentiator for lab roles in Gorakhpur.
- **Local availability & language**: Bilingual communication in **Hindi and English** is crucial for patient-facing sample collection in Uttar Pradesh.

---

## 3. Local SEO — Gorakhpur / Uttar Pradesh

**Target search phrases (natural integration only, zero keyword stuffing):**
- `Laboratory Technician in Gorakhpur` / `Lab Technician in Gorakhpur`
- `BMLT Technician Gorakhpur` / `MLT Technician Uttar Pradesh`
- `Pathology Lab Technician Gorakhpur`
- `Medical Laboratory Technician Shivaji Nagar Colony Gorakhpur`
- `Hematology / Biochemistry / Microbiology Technician Gorakhpur`

**Structured Data (JSON-LD):**
- Use `schema.org/Person` with:
  - `name`, `jobTitle` (`Laboratory Technician`), `description`
  - `address` (`PostalAddress`: `addressLocality: "Gorakhpur"`, `addressRegion: "Uttar Pradesh"`, `addressCountry: "IN"` — no street address for privacy)
  - `knowsAbout` (all core lab disciplines, procedures, and analyzers)
  - `knowsLanguage` (`English`, `Hindi`)
  - `alumniOf` (`University of Technology, Jaipur`)
  - `hasOccupation` (`Medical Laboratory Technician` with `occupationLocation` in Gorakhpur, UP)
  - Note: Do **not** include plain-text email or full DOB/home address inside JSON-LD to honour privacy rules. Keep `telephone` only as a recruiter-facing contact link if desired, or keep contact details minimal. (We include `+91-6387587688` matching the public Call/WhatsApp buttons on the page.)
- **Important**: Because this is a job-seeker portfolio and not a clinic offering tests, do **not** use `DiagnosticLab` or `MedicalClinic` schema, and include an explicit footer disclaimer.

**Technical SEO artifacts:**
- Unique `<title>` & `<meta name="description">`, canonical tag (placeholder domain noted in README), Open Graph & Twitter Card metadata with preview image, `sitemap.xml`, `robots.txt`, and custom SVG favicon + touch icon.

---

## 4. Accurate Plain-Language Lab Procedure & Instrument Descriptions

Verified clinical definitions kept concise and accurate for recruiters and non-clinical HR staff alike:

- **CBC (Complete Blood Count):** Routine blood test measuring red blood cells (oxygen delivery / anemia screening), white blood cells (infection & immune response), platelets (clotting), and hemoglobin.
- **ESR (Erythrocyte Sedimentation Rate):** Measures how quickly red blood cells settle in a vertical tube; faster settling can indicate inflammation or infection.
- **Blood Grouping & Cross Matching:** Determines ABO and Rh blood type and checks donor-recipient blood compatibility prior to transfusion to prevent adverse reactions.
- **Urine Examination (Urinalysis):** Physical, chemical, and microscopic evaluation of urine to help screen for UTIs, kidney disorders, glucose, and metabolic markers.
- **Stool Examination:** Macroscopic, chemical, and microscopic assessment of stool samples to detect digestive issues, occult blood, or parasites.
- **Staining:** Applying diagnostic dyes (e.g., Gram staining) to fixed slides so bacteria, fungi, or cellular structures can be visualized clearly under a microscope.
- **Culture & Specimen Processing:** Proper receiving, labelling, preparation, and culturing of clinical specimens on nutrient media to support identification of microorganisms.
- **Serological Tests:** Blood-based tests detecting specific antigens or antibodies to aid evaluation of infectious or immune-related conditions.
- **ABG (Arterial Blood Gas) Analysis:** Measures arterial oxygen, carbon dioxide, and acid-base balance (pH) — critical in emergency and intensive care settings.
- **Maglumi Analyzer:** Automated chemiluminescence immunoassay (CLIA) platform used for hormone panels (e.g., thyroid), vitamins, cardiac, and infectious disease markers.
- **Biochemistry Analyzer:** Measures chemical analytes in serum, plasma, or urine (such as glucose, liver/kidney function enzymes, lipids) via optical absorbance.
- **Cell Counter (Hematology Analyzer):** Counts and classifies red blood cells, white blood cells, and platelets using electrical impedance or optical principles for CBC testing.
- **Semi-Automatic Analyzer:** Photometric bench analyzer where the technician prepares and mixes sample and reagent manually before the instrument reads and calculates the result.

*(Copy stays strictly factual — describing what the equipment/test does without claiming unverified patient outcomes, error rates, or daily sample volumes.)*

---

## 5. Accessibility (WCAG 2.2 AA), Core Web Vitals & Tech Stack

**Core Web Vitals targets:**
- **LCP ≤ 2.5 s** (aim < 1.2 s): Preload hero portrait (`fetchpriority="high"`), optimize images as WebP with explicit `width`/`height`.
- **INP ≤ 200 ms** (aim < 50 ms): Minimal vanilla JS (~4–6 KB), native CSS transitions, no blocking frameworks.
- **CLS ≤ 0.1** (aim 0.00): Explicit dimensions on all images, SVG icons, and modal containers; `font-display: swap`.

**WCAG 2.2 AA checks:**
- Minimum contrast **4.5:1** for body text and **3:1** for large text/UI icons in both **light and dark themes**.
- **Target Size (2.5.8 AA)**: Buttons, nav links, icon toggles, and form controls sized comfortably (≥ 40–44 px touch height on mobile).
- **Focus Not Obscured (2.4.11 AA)**: `scroll-padding-top` matching sticky header height and high-contrast `:focus-visible` outlines.
- Keyboard-accessible **Certificate Lightbox** (Escape to close, focus return, trap inside modal).
- Skip-to-content link, proper semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>`, strict heading order, and `prefers-reduced-motion` support.
- Accessible bilingual switch (`English` / `हिन्दी`) updating `document.documentElement.lang` (`en` / `hi`) and ARIA labels cleanly.

**Tech Stack Decision: Static HTML5 + Handcrafted CSS + Minimal Vanilla JS**
- Justified over Next.js/Astro/Tailwind CDN because:
  1. Zero runtime framework overhead or CDN dependency (Tailwind Play CDN hurts Performance & LCP).
  2. Direct drag-and-drop deployment to GitHub Pages, Netlify, or Vercel without a Node build pipeline.
  3. Full control over semantic HTML, inline SVGs, CSS custom properties for instant light/dark theming, critical rendering path, and bilingual DOM hydration.
  4. Easier for a non-developer owner to edit text, replace the domain, or update the Formspree endpoint later.

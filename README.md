# Deepak Nayak — Laboratory Technician Portfolio

A fast, mobile-first, accessible single-page portfolio website built for **Deepak Nayak**, a Laboratory Technician (Medical Laboratory Technology) based in Gorakhpur, Uttar Pradesh, India.

## Features
- **Clinical, recruiter-first design** in deep medical teal, crisp whites, and a restrained terracotta accent inspired by Deepak's resume.
- **Zero-build static stack**: Pure semantic HTML5, modern CSS (`styles.css`), and minimal vanilla JavaScript (`app.js`).
- **Light & Dark mode** respecting system preference with persistent toggle.
- **Bilingual toggle (English / हिन्दी)** covering all major sections, updating `<html lang>` dynamically.
- **Verified trust signals**: Pulse Care Pathology role timeline (`04 Jan 2024 – 11 Jan 2026`) with a keyboard-accessible **Experience Certificate Lightbox**.
- **Privacy-first**:
  - Date of birth, father's name, marital status, and full home address are **excluded** from both the site and downloadable resume PDF.
  - Only city/area (`Shivaji Nagar Colony area, Gorakhpur, UP`) is displayed.
  - The email address is **not** printed in plain HTML text; it is assembled via JavaScript on click to reduce spam scraping.
- **Local SEO ready**: Meta tags, Open Graph & Twitter preview card (`assets/images/og-image.png`), `schema.org/Person` JSON-LD, `sitemap.xml`, `robots.txt`, canonical tag, and SVG favicon.
- **WCAG 2.2 AA accessibility**: High contrast in light/dark themes, skip link, semantic landmarks, focus outlines, `prefers-reduced-motion` support, and keyboard-trapped modal.

## Project Structure
```text
├── index.html                        # Main single-page portfolio
├── styles.css                        # Responsive light/dark stylesheet
├── app.js                            # Theme, EN/HI toggle, lightbox, form logic
├── favicon.svg                       # Custom microscope SVG favicon
├── robots.txt                        # Crawler instructions + sitemap link
├── sitemap.xml                       # XML sitemap
├── research.md                       # Phase 1 research brief & tech rationale
├── README.md                         # Setup, deployment & placeholders
└── assets/
    ├── Deepak-Nayak-Resume.pdf       # Clean, privacy-safe 1-page resume PDF
    ├── videos/
    │   ├── lab-clip-1.mp4            # Microscopy & Maglumi 800 bench clip
    │   ├── lab-clip-2.mp4            # Agappe Mispa analyzer workstation clip
    │   └── lab-clip-3.mp4            # Maglumi console & LIMS review clip
    └── images/
        ├── deepak-portrait.webp      # Cropped microscope portrait (WebP)
        ├── deepak-portrait.jpg       # Portrait fallback (JPG)
        ├── ayush-pathology-certificate.webp        # Ayush Pathology certificate (lightbox)
        ├── ayush-pathology-certificate-thumb.webp  # Ayush Pathology preview thumbnail
        ├── pulse-care-certificate.webp             # Pulse Care certificate (lightbox)
        ├── pulse-care-certificate-thumb.webp       # Pulse Care preview thumbnail
        ├── bench-microscope-maglumi.webp           # Annotated microscope & Maglumi 800 bench photo
        ├── bench-agappe-mispa.webp                 # Annotated Agappe Mispa analyzer photo
        ├── culture-plate-2sector.webp              # 2-sector agar plate (patient IDs redacted)
        ├── culture-plate-3sector.webp              # 3-sector agar plate (patient IDs redacted)
        ├── lab-clip-1-poster.webp    # Video 1 poster frame (WebP)
        ├── lab-clip-2-poster.webp    # Video 2 poster frame (WebP)
        ├── lab-clip-3-poster.webp    # Video 3 poster frame (WebP)
        ├── og-image.png              # Social sharing preview (1200×630)
        └── apple-touch-icon.png      # iOS touch icon (180×180)
```

## Run Locally
You can double-click `index.html` for a quick look, or serve it cleanly over HTTP:

```powershell
# Using Python 3
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

---

## Free Hosting Deployment Options

### Option 1: Netlify Drop (Fastest — 1 minute)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free).
2. Drag and drop this entire project folder into the browser window.
3. Netlify publishes immediately with a free HTTPS URL (`https://your-site.netlify.app`).
4. Optional: Connect a custom domain under **Site configuration → Domain management**.

### Option 2: GitHub Pages (Free forever)
1. Create a new public repository on GitHub (e.g., `deepak-nayak-portfolio`).
2. Upload all files from this folder (or push with `git`).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Select `main` branch and `/ (root)` folder, then click **Save**.
5. Your site will be live at `https://<username>.github.io/deepak-nayak-portfolio/`.

### Option 3: Vercel (Free & fast CDN)
1. Push this folder to a GitHub repository.
2. Sign in to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Leave Framework Preset as **Other** (no build command needed) and click **Deploy**.

---

## Placeholders to Fill In Before Sharing Publicly
Search the project folder and replace these three items:

1. **Live Domain URL** (currently `https://deepaknayak-mlt.example.com/`):
   - Update in `index.html` (canonical tag, `og:url`, `og:image`, `twitter:image`, and JSON-LD `url`/`image`).
   - Update in `sitemap.xml` and `robots.txt`.
2. **Contact Form Endpoint** (currently `REPLACE_WITH_YOUR_FORMSPREE_ID` in `index.html`):
   - Create a free form at [formspree.io](https://formspree.io/), copy your form endpoint (`https://formspree.io/f/xxxxxxxx`), and replace the `action` attribute on `<form id="contact-form">`.
   - *Note:* Until replaced, the form safely falls back to opening the visitor's email app pre-filled with their message.
3. **WhatsApp Number Confirmation**:
   - Confirm that `+91 63875 87688` is active on WhatsApp (currently linked in the Hero and Contact WhatsApp buttons via `https://wa.me/916387587688`).
4. **Optional — Paramedical Registration & Future Links**:
   - Once your BMLT degree is completed and any statutory registration (e.g., UP State Medical Faculty / Paramedical Council) is issued, add it to the Education section, Resume PDF, and JSON-LD.
   - If you create a LinkedIn profile, add its URL to `sameAs` in the JSON-LD script in `index.html`.

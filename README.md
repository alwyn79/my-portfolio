# Alwyn Roy — Cloud, DevOps & FinOps Portfolio

A modern, responsive, recruiter-friendly portfolio website for **Alwyn Roy** (Cloud Engineer | DevOps Engineer | FinOps Engineer), built on the existing static web architecture for zero-build deployment on GitHub Pages.

## Key Features

- **Dark-First Theme with Light Mode Toggle**: Persisted in `localStorage` via CSS custom properties and Tailwind's `class` dark mode.
- **Professional Profile & Experience**: Highlights 3.7+ years of experience across AWS and Oracle Cloud Infrastructure (OCI), including Checkout-Point Technologies Private Limited and Abilytics Consulting Pvt Ltd.
- **Categorized Technical Skills**: Covers Cloud Platforms, DevOps & Automation, Monitoring & Observability, Programming & Scripting, Databases, and FinOps & Cloud Optimization.
- **Interactive Project Filtering & Architecture Views**: Filter projects by category (*Monitoring & Observability*, *Cloud & IaC*, *FinOps*, *Full-Stack*) and toggle inline architecture diagrams.
- **Certifications & Career Journey**: Showcases AWS SAA-C03, OCI Foundations Associate, FinOps Certification, and MongoDB Developer Certification alongside a career progression timeline.
- **GitHub Profile Integration**: Fetches live public repository metadata from the GitHub REST API (`alwyn79`) with a static fallback.
- **Accessible Contact Form**: Client-side validation, honeypot spam protection, human verification check, email copy helper, and `mailto:` delivery fallback.
- **SEO & Accessibility**: Semantic landmarks, skip-to-content link, ARIA attributes, Open Graph/Twitter metadata, and JSON-LD `Person` schema.

## Repository Structure

```text
.
├── .github/workflows/static.yml   # GitHub Pages deployment workflow
├── index.html                     # Semantic HTML structure & SEO metadata
├── styles.css                     # Dark/Light theme tokens & custom component styles
├── script.js                      # Theme toggle, filtering, validation, GitHub API
├── resume.pdf                     # Downloadable resume
├── resume1.pdf                    # Previous resume archive
└── README.md                      # Project documentation & deployment guide
```

## Local Development & Preview

Because this is a zero-build static site, you can preview it locally using any static file server:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Deployment (GitHub Pages)

This repository includes `.github/workflows/static.yml`, which automatically deploys the site to GitHub Pages on every push to `main`:

1. Commit and push your changes to the `main` branch.
2. In your GitHub repository settings, ensure **Settings → Pages → Source** is set to **GitHub Actions**.
3. The **Deploy static content to Pages** workflow will publish the updated site automatically.

## Customization Notes

- **Experience Dates**: Update `[Start Date – Present]` and `[Start Date – End Date]` placeholders in `index.html` under the `#experience` section with exact employment dates.
- **Contact Form Endpoint**: The contact form currently validates input and opens the user's mail client via `mailto:alwynroy79@gmail.com`. To submit directly without a mail client, connect a static form endpoint (such as Formspree or Web3Forms) inside `initContactForm()` in `script.js`.
- **Resume**: Replace `resume.pdf` in the repository root to update the downloadable resume.

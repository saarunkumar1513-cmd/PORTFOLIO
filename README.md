# Arunkumar S — Developer Portfolio

Personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Router**, backed by centralized configuration files so all content can be updated without editing component JSX.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Editing Portfolio Content (No JSX Changes Needed)

All sections read directly from `src/data/`:

| File | What It Controls |
| --- | --- |
| `src/data/profile.js` | Name, titles, tagline, About bio, developer info card, resume URL, social links, avatar path, contact details |
| `src/data/skills.js` | Skill categories and skill badges |
| `src/data/projects.js` | Project cards, filter categories, thumbnails, GitHub/Demo URLs, status, featured flags, architecture details |
| `src/data/experience.js` | Training & experience timeline |
| `src/data/education.js` | Education timeline and scores |
| `src/data/certifications.js` | Certifications and credential links |
| `src/data/achievements.js` | Achievements cards and dates |

### Adding or Updating Projects
Open `src/data/projects.js` and add or modify objects inside `projects`:
- Set `githubUrl` or `liveDemoUrl` to `""` to hide that button automatically.
- Set `status` to `"Completed"`, `"In Development"`, or `"Concept"`.
- Set `featured: true` to highlight a project with a Featured badge.
- Place custom project images in `public/projects/` and reference them as `"/projects/your-image.png"`.

### Adding a Profile Photo or Updating Resume
- **Profile Photo**: Place your photo in `public/profile/` (e.g., `public/profile/avatar.jpg`) and set `avatarUrl: "/profile/avatar.jpg"` in `src/data/profile.js`. Leave `""` to display the monogram placeholder.
- **LinkedIn URL**: Set `social.linkedinUrl` in `src/data/profile.js` when ready.
- **Resume PDF**: Replace `public/resume/ARUNKUMAR_RESUME.pdf` to update the downloadable resume.

---

## Contact Form Email Setup

By default, if `VITE_CONTACT_ENDPOINT` is empty, the contact form validates inputs and opens a pre-filled `mailto:` fallback to `saarunkumar1513@gmail.com` without displaying any fake confirmation.

### Option A: Formspree / Hosted Form Endpoint
1. Copy `.env.example` to `.env`.
2. Set `VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id`.

### Option B: Included Python Flask + SQLite Backend (`backend/app.py`)
1. Install Python dependencies:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```
2. Set environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_RECIPIENT_EMAIL`) and run:
   ```bash
   python app.py
   ```
3. Set `VITE_CONTACT_ENDPOINT=http://localhost:5000/api/contact` in `.env`.

---

## Deployment

- **Vercel / Netlify**: Connect the repository, set build command `npm run build` and output directory `dist`. Add `VITE_CONTACT_ENDPOINT` in project environment variables if using a remote contact endpoint. Configure SPA fallback rewrite (`/* -> /index.html`) so direct `/projects/:slug` URLs work on refresh.


# Mohammad Hashim — Portfolio (React Frontend Only)

A premium, dark-themed, animated personal portfolio built with React —
no backend or database required. All content lives in one file you edit
directly.

- **Stack:** React + Vite, Tailwind CSS, Framer Motion, React Icons, React Router
- **Deploy target:** Vercel, Netlify, GitHub Pages, or any static host

---

## Project structure

```
client/
├── src/
│   ├── components/   Sidebar, cards, timeline, skill bars, etc.
│   ├── data/
│   │   └── content.js   <-- ALL your content lives here (edit this file)
│   ├── pages/         About, Education, Experience, Skills, Projects,
│   │                  Certificates, Contact
│   └── App.jsx
├── public/            Put avatar.jpg, resume.pdf, project images here
└── vercel.json         SPA rewrite rule (harmless on other hosts too)
```

---

## 1. Local setup

```bash
cd client
npm install
npm run dev       # starts on http://localhost:5173
```

## 2. Editing your content

Everything on the site — your name, bio, education, experience, skills,
projects, and certificates — comes from **`src/data/content.js`**. Open it
and edit the plain JavaScript objects/arrays directly. No admin panel, no
login, no database: save the file and the site updates.

- **Avatar / resume:** drop `avatar.jpg` and `resume.pdf` into `client/public/`,
  then reference them as `/avatar.jpg` and `/resume.pdf` in `content.js`
  (already set up that way by default).
- **Project & certificate images:** drop images into `public/projects/` or
  `public/certificates/`, then point `image: "/projects/your-file.jpg"` at
  them — or just use any external image URL.

## 3. Contact form

There's no backend to receive form submissions, so the Contact page opens
the visitor's email client with the message pre-filled (a `mailto:` link) —
zero setup required. If you'd rather collect messages directly on the site,
two frontend-only options that don't need a server:

- **[EmailJS](https://www.emailjs.com/)** — sends the form as an email from
  the browser using an API key.
- **[Formspree](https://formspree.io/)** — point the form's `action` at a
  Formspree endpoint and it forwards submissions to your inbox.

Either just needs a small edit to `handleSubmit` in `src/pages/Contact.jsx`.

## 4. Deployment

### Vercel (recommended)
1. Push this folder to GitHub.
2. Import the repo at [vercel.com](https://vercel.com), set root directory
   to `client` if it's part of a larger repo.
3. Framework preset: Vite. Deploy — no environment variables needed.

### Netlify
1. Build command: `npm run build` · Publish directory: `dist`.
2. Add a `_redirects` file with `/* /index.html 200` for SPA routing
   (or use the included `vercel.json` as a reference for the same rule).

---

Made with care for a fast, editable, production-ready personal portfolio.

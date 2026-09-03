# Pratyush Narayan — Portfolio

A premium, dynamically-updatable personal portfolio built with Next.js 14 (App Router), TypeScript,
Tailwind CSS, MongoDB/Mongoose, and NextAuth. All portfolio content — profile, experience, projects,
skills, education, certifications, achievements, social links, and homepage layout — is stored in the
database and editable from `/admin`. No code changes are needed to update content.

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Local setup](#local-setup)
- [Environment variables](#environment-variables)
- [Database setup + seeding](#database-setup--seeding)
- [Admin usage](#admin-usage)
  - [Uploading your resume, photo, and certificate images](#uploading-your-resume-photo-and-certificate-images)
  - [The achievements gallery](#the-achievements-gallery)
- [Configuring email](#configuring-email)
- [Configuring file storage for production](#configuring-file-storage-for-production)
- [Development commands](#development-commands)
- [Deployment (Vercel)](#deployment-vercel)
- [Project structure](#project-structure)
- [What's fully built vs. intentionally left as a stub](#whats-fully-built-vs-intentionally-left-as-a-stub)

## Features

- Public portfolio: hero, at-a-glance metrics, about, experience timeline, filterable project grid
  with full case-study pages (`/projects/[slug]`), skills grouped by category, education timeline,
  an achievements + certifications gallery with a lightbox for certificate images, and a contact form.
- Light / dark / system theme with no flash-of-wrong-theme on load.
- Admin dashboard (`/admin`) with authenticated login, protected by NextAuth + middleware equivalent
  (server-side session check in the dashboard layout).
- Full CRUD for Experience, Projects, Skills, Education, Certifications, Achievements, and Social
  Links — add, edit, delete, all from the browser.
- Site settings page to control the site title/description, accent color, default theme, and which
  homepage sections are enabled and in what order.
- Contact form with server-side Zod validation, basic rate limiting, and a swappable email provider.
- Image/PDF upload endpoint with local-disk storage by default (swap to S3/Cloudinary for production).
- SEO: dynamic metadata, Open Graph, Twitter cards, per-project metadata.
- Custom 404 page, graceful "no data yet" empty state if the database isn't configured.

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · MongoDB + Mongoose · NextAuth (Credentials) ·
Zod · Framer Motion · Lucide icons · Sonner (toasts)

## Local setup

```bash
npm install
cp .env.example .env.local   # then fill in real values, see below
npm run seed                 # populates the DB with your resume content + creates your admin login
npm run dev
```

Visit `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the
admin dashboard.

## Environment variables

See `.env.example` for the full list. The important ones:

| Variable | Required | Notes |
|---|---|---|
| `DATABASE_URL` | Yes | MongoDB connection string. A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster works well. |
| `AUTH_SECRET` | Yes | Long random string. Generate with `openssl rand -base64 32`. |
| `NEXTAUTH_URL` | Yes (prod) | Your deployed URL, e.g. `https://pratyushnarayan.dev`. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used by `npm run seed` | Creates/updates your admin login. Change the password after first login isn't built in yet — just re-run the seed script with a new value, or update the `AdminUser` document directly. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Used for canonical URLs and OG metadata. |
| `EMAIL_PROVIDER` | No (defaults to `console`) | See [Configuring email](#configuring-email). |
| `STORAGE_PROVIDER` | No (defaults to `local`) | See [Configuring file storage](#configuring-file-storage-for-production). |

## Database setup + seeding

`npm run seed` (via `scripts/seed.ts`) populates:

- Your admin login (from `ADMIN_EMAIL` / `ADMIN_PASSWORD`)
- Profile, all 4 experience entries, the EaseLearn project, your full skills list, education, 3
  certifications, and 3 achievement entries (2× Performance Excellence Award + Innovation and Process
  Improvement Award at Quess Corp) — all taken directly from your resume plus what you told me. Nothing
  is fabricated: social link URLs, exact award dates, and all images are left blank/disabled so they
  show up as "needs your input" in the admin rather than containing made-up data.

Re-running `npm run seed` **replaces** Experience/Projects/Skills/Education/Certifications/Achievements
and social links with the seed data again — don't re-run it after you've customized things in the admin,
unless you want to reset back to the resume baseline. It's safe to re-run for the `AdminUser` (just
upserts) and won't touch your `SiteSettings` toggles unless you also delete that collection.

## Admin usage

Log in at `/admin/login` with the email/password from your `.env.local`. From the sidebar you can edit:

- **Profile** — name, headline, bio, journey, current focus, availability badge, resume URL, and the
  4 "at a glance" metrics.
- **Experience / Projects / Skills / Education / Certifications / Achievements** — each has an "add
  new" form at the top and a list below with Edit/Delete for existing entries.
- **Social links** — inline-editable list; toggle "On" to show/hide each icon on the site.
- **Settings** — site title/description, accent color, default theme, and per-section title/subtitle/
  enabled/order for the homepage.
- **Messages** — everything submitted through the public contact form.

### Uploading your resume, photo, and certificate images

The Certifications and Achievements forms have a real "Upload" button next to the image field — pick
a file and it uploads to `/api/admin/upload`, which stores it (locally by default) and fills in the
URL for you. Profile photo and resume currently take a pasted URL; if you want the same upload button
there, copy the `ImageUploadField` pattern from `src/components/admin/image-upload-field.tsx` into
`src/app/admin/(dashboard)/profile/page.tsx` — it's the same three lines everywhere it's used.

### The achievements gallery

The `Achievements & Certifications` section on your homepage automatically merges your **Achievements**
and **Certifications** collections into one gallery with a lightbox. Add your Quess Corp award
certificates there (with exact dates once you have them) and they'll show up right away — no code
changes needed.

## Configuring email

By default, contact-form submissions are just logged to the server console (`EMAIL_PROVIDER=console`)
so the app works with zero setup — messages are still saved to the database and visible under
`/admin/messages` either way. To actually receive an email:

1. Create a free [Resend](https://resend.com) account and get an API key.
2. Set `EMAIL_PROVIDER=resend`, `RESEND_API_KEY=...`, and `EMAIL_FROM=you@yourdomain.com`.

To use a different provider, edit `src/lib/email.ts` — it's a single small function.

## Configuring file storage for production

Local disk storage (`STORAGE_PROVIDER=local`) works for local development, but **Vercel's filesystem
is read-only and ephemeral in production** — uploaded files will not persist. Before deploying:

1. Pick a provider ([Vercel Blob](https://vercel.com/docs/storage/vercel-blob), Cloudinary, or AWS S3
   are all reasonable).
2. Implement the upload in `src/lib/storage.ts` (there's already a `provider` branch to extend — see
   how the `local` driver is written for the shape to match).
3. Set `STORAGE_PROVIDER` to your new value.

Nothing else in the app needs to change — every admin page that uploads images calls the same
`saveUpload()` function.

## Development commands

```bash
npm run dev      # local dev server
npm run build    # production build (also runs full TypeScript checking)
npm run start    # run the production build locally
npm run seed     # (re)populate the database from resume data
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it into [Vercel](https://vercel.com/new).
3. Add all variables from `.env.example` in the Vercel project's Environment Variables settings
   (use your real MongoDB Atlas URI, a fresh `AUTH_SECRET`, and your production `NEXTAUTH_URL`).
4. Set `STORAGE_PROVIDER` to a real provider before relying on file uploads in production (see above).
5. Deploy. Run `npm run seed` once locally pointed at your production `DATABASE_URL` (or add a
   one-off script/Vercel CLI command) to populate the live database.

## Project structure

```
src/
  app/                     Next.js App Router routes
    admin/(dashboard)/     Protected admin CRUD pages (server actions, no separate API routes)
    admin/login/           Public admin login page
    api/                   Contact form, NextAuth, and file upload routes
    projects/[slug]/       Project case study pages
  components/
    admin/                 Shared admin UI (buttons, headers, image upload)
    layout/                Navbar, footer
    providers/             Theme + auth context providers
    sections/               Public homepage sections (hero, about, experience, projects, ...)
    ui/                    Small shared UI primitives
  lib/
    actions/               Server actions for all admin CRUD, grouped by domain
    auth.ts                NextAuth config
    db.ts                  Mongoose connection helper
    email.ts               Swappable email abstraction
    storage.ts             Swappable file storage abstraction
    validations.ts          Zod schemas for every entity
  models/                  Mongoose schemas
scripts/seed.ts            Seeds the database from resume content
```

## What's fully built vs. intentionally left as a stub

Built and working end-to-end: public site, all sections listed above, project case studies, contact
form, full admin CRUD for every content type, site settings/section ordering, image uploads, SEO
metadata, custom 404, light/dark/system theme.

Left as an intentional stub, since the resume has no content for them yet (adding content is a
content decision for you, not a code change):

- **Blog** — the `BlogPost` model exists and is ready to wire up an admin CRUD page + `/blog` and
  `/blog/[slug]` routes the same way Projects is done, whenever you want to start writing.
- **Testimonials** — same story: the model exists; the section is disabled in `SiteSettings` by
  default since there's no real testimonial to show yet. Add one in the database and flip the section
  on.
- **GitHub/LinkedIn integration** — social link URLs are blank in the seed data because the resume
  only showed icons, not actual hrefs. Add them in `/admin/social-links` and they'll appear in the
  navbar, hero, and footer automatically.

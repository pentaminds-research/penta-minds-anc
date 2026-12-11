# Ascend Nexus Circle (ANC) — community.pentaminds.in

HTML + CSS + JavaScript (GSAP ScrollTrigger) front end, Python (Flask) API, MySQL database.
Content and page structure come from the ANC site; the look, layout and animation come from the original Penta Minds community page (navy / teal / amber, Bricolage Grotesque + Instrument Sans).

## Run it

```bash
pip install -r requirements.txt
cp .env.example .env                               # then set DB_* values in your environment

# 1. database (needs a running MySQL 8 / MariaDB 10.6+)
export DB_USER=root DB_PASSWORD=your-password      # Windows: set DB_USER=root
python init_db.py                                  # creates `pentaminds` + tables
# existing database instead: run database/migrations/001_anc_update.sql and 002_notify_fields.sql once

# 2. app
python app.py                                      # http://localhost:5000
```
Production: `gunicorn -w 3 app:app` behind nginx/Caddy with HTTPS. Use a dedicated MySQL user
with SELECT/INSERT/UPDATE on `pentaminds` (see `.env.example`). See `docs/DEPLOYMENT.md` and `docs/CONTENT-GUIDE.md`.

## Pages
| Page | File |
|---|---|
| Home (8 sections) | `static/index.html` |
| How it works, Divisions, Research initiative, Chapters, Events, FAQ, Contact | `static/*.html` |
| Join (launch "notify me" form), Join the team | `static/join.html`, `static/join-team.html` |
| One chapter, served at `/anc-<slug>` | `static/chapter.html` (filled from the `chapters` table) |
| 404 | `static/404.html` |

The header and footer are written once in `static/js/main.js`, so every page shares them.

## What is animated (GSAP + ScrollTrigger)
| Section | Effect |
|---|---|
| Hero | Staggered intro; six-point network (one point per division) draws itself, then rotates as you scroll (labels stay upright) |
| About | Lead sentence lights up word by word (scrub); four points draw in |
| How you get in | Process line fills as you reach each step |
| Six divisions | Pinned horizontal scroll with progress meter |
| Stay in the circle | Parallax background |
| Inner pages | Heading rise, cards / FAQ rows / tables reveal on scroll |
| Whole site | Scroll-progress bar, nav hides on scroll down |

Mobile (<= 960px) uses simple reveals instead of pinning. `prefers-reduced-motion` turns the scroll animation off.
Pages still work if the GSAP scripts fail to load.

## Self-hosting
GSAP and both fonts are served from `static/vendor/` and `static/fonts/` (no CDN). See `docs/DEPLOYMENT.md` and `deploy/nginx.conf.example` for headers and rate limiting.

## Content settings
- Links, mailboxes, policy URLs, launch switch (`applicationsOpen`) and hiring form: the `C` object at the top of `static/js/main.js`.
- Launch banner: `static/css/banner.css` + `static/js/banner.js`. Set the Instagram handle in `banner.js`. To remove it, delete its two lines from each page.
- Chapters: insert rows in `chapters` with `slug`, `acronym`, `is_approved=1`, `status='active'`; the page appears at `/anc-<slug>`.

```sql
INSERT INTO chapters (slug, acronym, institution_name, city, status, is_approved, introduction)
  VALUES ('xyz', 'XYZ', 'Example University', 'City', 'active', 1, 'Chapter introduction…');
```
Rules enforced by the API: chapters need `is_approved=1` and `status='active'` (leadership shows only if `show_leadership=1`);
stats need `is_verified=1`; events need `is_published=1`; testimonials need both `consent_given=1` and `is_approved=1`.
No fake data is seeded: the site shows honest "Coming soon / In progress" states until real records exist.

## API
`GET /api/stats | /api/achievements | /api/chapters | /api/events | /api/testimonials | /api/health`
`POST /api/notify` (launch sign-up, the only form live now) · `POST /api/applications` · `POST /api/events/<id>/register`

Forms have server-side validation, a honeypot field, duplicate-email protection and a basic per-IP rate limit.
Applications stay closed until launch; flip `applicationsOpen` in `main.js` (see `docs/CONTENT-GUIDE.md`).

## Not in this release
Member portal, President console and admin panel.

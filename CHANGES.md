# Launch-readiness changes (ANC site)

REPLACE (existing files): static/index.html, how-it-works.html, divisions.html, join.html, join-team.html, faq.html, contact.html, research.html, events.html, chapters.html, chapter.html, 404.html, static/js/main.js, static/js/banner.js, static/css/style.css, app.py, database/schema.sql, README.md
ADD: static/css/fonts.css, static/fonts/*.woff2, static/vendor/gsap.min.js + ScrollTrigger.min.js, static/img/anc-social-preview.png, database/migrations/002_notify_fields.sql, docs/DEPLOYMENT.md, docs/CONTENT-GUIDE.md, deploy/nginx.conf.example
DELETE: database/migrations/001_anc_updates.sql (empty duplicate)
RUN ONCE on the live database: database/migrations/002_notify_fields.sql

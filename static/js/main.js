/* Ascend Nexus Circle — shared header/footer, forms, GSAP ScrollTrigger + API client */
(() => {
  "use strict";

  /* ---------- Content settings: edit links, emails and the hiring form here ---------- */
  const C = {
    logo: "https://ik.imagekit.io/pmrc/assets/anc/logo/anc-logo.png",
    // official mailboxes
    email: "writeus@anc.pentaminds.in",      // general
    legal: "legal@anc.pentaminds.in",        // privacy & legal
    // official links
    policy: "https://go.pentaminds.in/privacy",
    coc: "https://go.pentaminds.in/coc",
    terms: "https://go.pentaminds.in/terms",
    ig: "https://anc.pentaminds.in/instagram",
    igHandle: "@ascendnexucircle",
    li: "https://linkedin.com/company/pentaminds-research",
    cig: "https://instagram.com/pentaminds_in",
    web: "https://pentaminds.in",
    // LAUNCH SWITCH: set applicationsOpen to true on launch day.
    // The notify-me form is then replaced by a link to the full application form,
    // and every [data-notify-cta] button becomes "Apply now".
    applicationsOpen: false,
    applyUrl: "https://anc.pentaminds.in/join",
    // core team (Join the team) application form; mailto is the fallback if this is ever emptied
    hire: "https://anc.pentaminds.in/join-core",
    hireFallback: "mailto:writeus@anc.pentaminds.in",
  };
  const applicationsOpen = C.applicationsOpen === true && !!C.applyUrl;


  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- tiny helpers ---------- */
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text; // textContent only: API data is never injected as HTML
    return n;
  };
  const api = async (path, opts) => {
    try {
      const r = await fetch(path, opts);
      const data = await r.json().catch(() => ({}));
      return { ok: r.ok, status: r.status, data };
    } catch (e) {
      return { ok: false, status: 0, data: {} };
    }
  };
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  /* ---------- header ---------- */
  const NAV = [
    ["About", "/#about"],
    ["How it works", "/how-it-works.html"],
    ["Divisions", "/divisions.html"],
    ["Chapters", "/chapters.html"],
    ["Events", "/events.html"],
    ["FAQ", "/faq.html"],
    ["Contact", "/contact.html"],
  ];
  const nav = $("#nav");
  if (nav) {
    const here = location.pathname.replace(/\/$/, "") || "/";
    nav.innerHTML = `
      <a class="brand" href="/" aria-label="Ascend Nexus Circle home">
<img src="${C.logo}" alt="" height="34" decoding="async">
        <span>Ascend Nexus Circle</span>
      </a>
      <nav aria-label="Primary" id="primaryNav">
        <ul>${NAV.map(([t, u]) => `<li><a href="${u}"${u === here ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
        <div class="nav-actions">
          <a class="btn btn-ghost btn-sm" href="/join-team.html"${here === "/join-team.html" ? ' aria-current="page"' : ""}>Join the team</a>
          <a class="btn btn-amber btn-sm" href="/join.html" data-notify-cta>Get notified</a>
        </div>
      </nav>
      <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="primaryNav"><span></span><span></span></button>`;
  }

  /* ---------- footer ---------- */
  const ftr = $("#ftr");
  if (ftr) {
    ftr.innerHTML = `
      <div class="wrap">
        <div class="cols">
          <div><h3>Ascend Nexus Circle</h3><p>Ascend. Connect. Discover.</p><p>An internal wing of <a href="${C.web}" rel="noopener">Penta Minds Research Council (PMRC)</a>.</p><p class="scope">PMRC is a council for research on technologies of all kinds, with no single focus. AI is its current focus only because it is the most prominent emerging technology right now.</p></div>
          <div><h3>Explore</h3><p><a href="/how-it-works.html">How it works</a></p><p><a href="/divisions.html">Divisions</a></p><p><a href="/research.html">Research initiative</a></p><p><a href="/join-team.html">Join the team</a></p><p><a href="https://community.pentaminds.in">community.pentaminds.in</a></p></div>
          <div><h3>Connect</h3><p><a href="mailto:${C.email}">${C.email}</a></p><p><a href="${C.ig}" rel="noopener">Instagram: ${C.igHandle}</a></p><p><a href="${C.li}" rel="noopener">Council on LinkedIn</a></p><p><a href="${C.cig}" rel="noopener">Council on Instagram</a></p><p><a href="/contact.html">All official mailboxes</a></p></div>
          <div><h3>Policies</h3><p><a href="${C.policy}" rel="noopener">Privacy Policy</a></p><p><a href="${C.coc}" rel="noopener">Code of Conduct</a></p><p><a href="${C.terms}" rel="noopener">Terms</a></p></div>
        </div>
        <p class="small">&copy; ${new Date().getFullYear()} Ascend Nexus Circle, a community of Penta Minds Research Council (PMRC).</p>
      </div>`;
  }

  /* ---------- menu ---------- */
  const menuBtn = $("#menuToggle"), navPanel = $("#primaryNav");
  const setMenu = (open, returnFocus) => {
    navPanel.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { const f = $("a", navPanel); if (f) setTimeout(() => f.focus(), 50); }
    else if (returnFocus) menuBtn.focus();
  };
  if (menuBtn && navPanel) {
    menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
    $$("a", navPanel).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      if (!open) return;
      if (e.key === "Escape") { setMenu(false, true); return; }
      if (e.key === "Tab") { // keep keyboard focus inside the open menu
        const items = [menuBtn, ...$$("a", navPanel)];
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- scroll progress + nav behaviour (works with or without GSAP) ---------- */
  const bar = $("#progressBar");
  let lastY = 0, ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    if (bar && !reduced) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (nav) {
      nav.classList.toggle("solid", y > 40);
      const open = menuBtn && menuBtn.getAttribute("aria-expanded") === "true";
      nav.style.transform = !reduced && y > 400 && y > lastY && !open && !nav.matches(":focus-within") ? "translateY(-110%)" : "none";
    }
    lastY = y;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  if (bar && reduced) bar.style.transform = "scaleX(1)";
  onScroll();

  /* ---------- launch switch: notify-me now, application form after launch ---------- */
  if (applicationsOpen) {
    $$("[data-notify-cta]").forEach((a) => { a.href = C.applyUrl; a.textContent = a.dataset.openLabel || "Apply now"; });
    $$("[data-open-text]").forEach((n) => { n.textContent = n.dataset.openText; });
  }

  /* ---------- launch "notify me" form ---------- */
  const nf = $("#notifyForm");
  if (nf && applicationsOpen) {
    const panel = el("div", "form-card");
    panel.appendChild(el("p", null, "Applications for Ascend Nexus Circle are open. Use the application form to apply."));
    const b = el("a", "btn btn-teal", "Open the application form"); b.href = C.applyUrl;
    panel.appendChild(b);
    nf.replaceWith(panel);
  } else if (nf) {
    const msg = $(".form-msg", nf);
    const thanks = (existing) => {
      msg.textContent = "";
      msg.append(existing ? "You are already on the list. We will email you when applications open. Follow " : "Thank you. You are on the list, and we will email you when applications open. Follow ");
      const a = el("a", null, C.igHandle); a.href = C.ig; a.rel = "noopener";
      msg.append(a, " for updates.");
      msg.classList.add("ok");
    };
    nf.addEventListener("submit", async (e) => {
      e.preventDefault();
      msg.className = "form-msg";
      const body = Object.fromEntries(new FormData(nf).entries());
      body.consent = nf.consent.checked;
      if (!String(body.full_name || "").trim()) { msg.textContent = "Please enter your name."; msg.classList.add("err"); nf.full_name.focus(); return; }
      if (!emailOk(String(body.email || ""))) { msg.textContent = "Enter a valid email address."; msg.classList.add("err"); nf.email.focus(); return; }
      if (!body.consent) { msg.textContent = "Please tick the consent box."; msg.classList.add("err"); return; }
      const submit = $("[type=submit]", nf);
      submit.disabled = true; msg.textContent = "Sending…";
      const res = await api("/api/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      submit.disabled = false;
      if (res.ok) {
        thanks(res.data.status === "exists");
        nf.reset();
      } else {
        msg.textContent = res.data.error || (res.status === 0 ? "Could not send. Please try again or write to " + C.email : "Something went wrong. Try again.");
        msg.classList.add("err");
      }
    });
  }

  /* ---------- hiring button (Join the team) ---------- */
  const hb = $("#hireBtn");
  if (hb) {
    if (C.hire) { hb.href = C.hire; }
    else { hb.href = C.hireFallback; hb.textContent = "Email us to apply"; } // never a bare "#"
  }

  /* ---------- dynamic data (MySQL via Flask) ---------- */
  const refreshSoon = (() => { let t; return () => { clearTimeout(t); t = setTimeout(() => hasGSAP && ScrollTrigger.refresh(), 120); }; })();
  let dataReady = Promise.resolve();

  // chapter directory
  const cl = $("#chapterList");
  if (cl) {
    dataReady = api("/api/chapters").then(({ data }) => {
      const list = data.chapters || [];
      if (!list.length) return;
      cl.className = "cards-grid";
      cl.textContent = "";
      list.forEach((ch) => {
        const c = el("a", "card");
        c.href = "/anc-" + encodeURIComponent(ch.slug || "");
        if (ch.logo_url) { const i = el("img", "logo"); i.src = ch.logo_url; i.alt = `${ch.institution_name} logo`; i.loading = "lazy"; c.appendChild(i); }
        c.appendChild(el("h4", null, ch.institution_name));
        if (ch.city) c.appendChild(el("p", null, ch.city));
        cl.appendChild(c);
      });
    });
  }

  // single chapter page: /anc-<slug> is served by chapter.html
  const cp = $("#chapter");
  if (cp) {
    const title = $("#chapterTitle"), city = $("#chapterCity");
    const slug = decodeURIComponent(location.pathname.replace(/^\/anc-/, ""));
    dataReady = api("/api/chapters").then(({ ok, data }) => {
      cp.textContent = "";
      if (!ok) { cp.appendChild(el("p", null, "Chapter details are unavailable right now.")); return; }
      const c = (data.chapters || []).find((x) => x.slug === slug);
      if (!c) {
        title.textContent = "Chapter not found";
        const p = el("p", null, "This chapter is not live yet. ");
        const a = el("a", null, "See all chapters"); a.href = "/chapters.html";
        p.append(a, ".");
        cp.appendChild(p);
        return;
      }
      title.textContent = `ANC ${c.institution_name} Chapter`;
      document.title = `${title.textContent} | Ascend Nexus Circle`;
      city.textContent = c.city || "";
      const prose = el("div", "prose");
      if (c.introduction) prose.appendChild(el("p", null, c.introduction));
      cp.appendChild(prose);
      if (c.activities) { cp.appendChild(el("h3", "sub", "Activities")); const p = el("div", "prose"); p.appendChild(el("p", null, c.activities)); cp.appendChild(p); }
      if (c.leadership) { const p = el("div", "prose"); p.appendChild(el("p", null, c.leadership)); cp.appendChild(p); }
      const row = el("div", "cta-row dark-text");
      const b = el("a", "btn btn-teal", "Get notified"); b.href = "/join.html";
      row.appendChild(b); cp.appendChild(row);
    });
  }
  dataReady.then(refreshSoon);

  if (!hasGSAP) {
    // page stays fully usable without animation
    $$(".steps li").forEach((li) => li.classList.add("on"));
    $$(".steps-line i").forEach((f) => { f.style.transform = "scaleY(1)"; });
    return;
  }

  const mm = gsap.matchMedia();

  /* ===== Home hero: network built in JS from the six divisions ===== */
  const hero = $("#hero");
  let netParts = null;
  if (hero) {
    const NS = "http://www.w3.org/2000/svg";
    const cx = 260, cy = 260, R = 175;
    const labels = ["Communications", "Research", "Community", "Events", "Outreach", "Content"];
    const colors = ["var(--amber)", "var(--teal)", "#ffffff", "var(--amber)", "var(--teal)", "#ffffff"];
    const N = labels.length, STEP = 360 / N;
    const pts = labels.map((_, i) => {
      const a = (-90 + i * STEP) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      const side = c > 0.3 ? 1 : c < -0.3 ? -1 : 0; // right / left / centre
      return {
        x: cx + R * c, y: cy + R * sn, anchor: side > 0 ? "start" : side < 0 ? "end" : "middle",
        lx: cx + R * c + side * 22, ly: cy + R * sn + (side ? 5 : sn < 0 ? -22 : 36),
      };
    });
    const edgesG = $("#edges"), nodesG = $("#nodes");
    const mk = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };
    const edgeEls = [], diagEls = [], nodeEls = [], labelEls = [];
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; edgeEls.push(mk("line", { x1: pts[i].x, y1: pts[i].y, x2: pts[j].x, y2: pts[j].y }, edgesG)); }
    for (let i = 0; i < N; i++) { const j = (i + 2) % N; diagEls.push(mk("line", { class: "diag", x1: pts[i].x, y1: pts[i].y, x2: pts[j].x, y2: pts[j].y }, edgesG)); }
    const core = mk("circle", { cx, cy, r: 7, fill: "var(--amber)" }, nodesG);
    pts.forEach((p, i) => {
      nodeEls.push(mk("circle", { cx: p.x, cy: p.y, r: 11, fill: colors[i] }, nodesG));
      const t = mk("text", { x: p.lx, y: p.ly, "text-anchor": p.anchor }, nodesG); t.textContent = labels[i]; labelEls.push(t);
    });
    netParts = { cx, cy, STEP, pts, edgeEls, diagEls, nodeEls, labelEls, core };

    // split hero title into words/chars
    const title = $("#heroTitle");
    const full = title.textContent;
    title.setAttribute("aria-label", full);
    title.textContent = "";
    full.split(" ").forEach((word, wi, arr) => {
      const w = el("span", "w"); w.setAttribute("aria-hidden", "true");
      [...word].forEach((c) => w.appendChild(el("span", "ch", c)));
      title.appendChild(w);
      if (wi < arr.length - 1) title.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------- reveal words for the About lead ---------- */
  const rt = $("#revealText");
  if (rt) {
    const words = rt.textContent.trim().split(/\s+/);
    rt.textContent = "";
    words.forEach((w, i) => { rt.appendChild(el("span", "rw", w)); if (i < words.length - 1) rt.appendChild(document.createTextNode(" ")); });
  }

  /* ===== Motion enabled ===== */
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    if (netParts) {
      const { cx, cy, STEP, pts, edgeEls, diagEls, nodeEls, labelEls, core } = netParts;
      // hero entrance: one orchestrated sequence
      edgeEls.concat(diagEls).forEach((l) => { const len = l.getTotalLength(); gsap.set(l, { strokeDasharray: len, strokeDashoffset: len }); });
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".tagline span", { yPercent: 120, opacity: 0, stagger: 0.12, duration: 0.7 })
        .from(".hero h1 .ch", { yPercent: 110, rotate: 6, opacity: 0, stagger: 0.018, duration: 0.8 }, "-=0.4")
        .from(".hero .lede, .hero .support, .hero .cta-row", { y: 24, opacity: 0, stagger: 0.12, duration: 0.7 }, "-=0.5")
        .to(edgeEls, { strokeDashoffset: 0, duration: 1.1, stagger: 0.1 }, 0.3)
        .from(nodeEls, { scale: 0, transformOrigin: "50% 50%", stagger: 0.1, duration: 0.6, ease: "back.out(2)" }, 0.5)
        .from(labelEls, { opacity: 0, stagger: 0.1, duration: 0.6 }, 0.8)
        .to(diagEls, { strokeDashoffset: 0, duration: 1.4, stagger: 0.12 }, 1)
        .from(core, { scale: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(3)" }, 1.4);

      // hero scrub: the circle turns, labels stay upright, copy drifts away
      const heroTl = gsap.timeline({ scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.8 } });
      heroTl
        .to("#netGroup", { rotation: STEP, svgOrigin: `${cx} ${cy}`, ease: "none" }, 0)
        .to("#network", { scale: 0.82, opacity: 0.35, ease: "none", transformOrigin: "50% 50%" }, 0)
        .to(".hero-copy", { yPercent: -14, opacity: 0.15, ease: "none" }, 0)
        .to(".scroll-cue", { opacity: 0 }, 0);
      labelEls.forEach((t, i) => heroTl.to(t, { rotation: -STEP, svgOrigin: `${pts[i].lx} ${pts[i].ly}`, ease: "none" }, 0));
    }

    // inner-page banner heading
    if ($(".page-hero")) gsap.from(".page-hero h1, .page-hero .lede", { y: 28, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" });

    // section headings: masked rise (one consistent treatment)
    $$(".section h2, .divisions h2, .join h2").forEach((h) => {
      gsap.from(h, { yPercent: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
    });

    // about: words light up as you scroll, then the four points draw in
    if (rt) gsap.to("#revealText .rw", { opacity: 1, stagger: 0.5, ease: "none", scrollTrigger: { trigger: "#revealText", start: "top 80%", end: "bottom 45%", scrub: true } });
    if ($(".why-points")) gsap.from(".why-points li", { scaleX: 0, transformOrigin: "0 50%", stagger: 0.1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: ".why-points", start: "top 85%", once: true } });

    // process line fills as you reach each step (works for every .steps list on the page)
    $$(".steps").forEach((list) => {
      const fill = $(".steps-line i", list);
      if (fill) gsap.to(fill, { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: true } });
      $$("li", list).forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 68%", toggleClass: { targets: li, className: "on" } }));
    });

    // join CTA parallax
    if ($("#join")) gsap.to(".join-bg", { yPercent: 14, ease: "none", scrollTrigger: { trigger: "#join", start: "top bottom", end: "bottom top", scrub: true } });

    // static cards, FAQ rows and tables rise in once; chapter cards from the database follow
    ScrollTrigger.batch(".cards-grid .card, .faq details, .tbl, .form-card", {
      start: "top 90%", once: true,
      onEnter: (b) => gsap.from(b, { y: 30, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" }),
    });
    dataReady.then(() => {
      ScrollTrigger.batch("#chapterList.cards-grid .card", {
        start: "top 90%", once: true,
        onEnter: (b) => gsap.from(b, { y: 30, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" }),
      });
    });
  });

  /* ===== Desktop only: divisions as a pinned horizontal scroll ===== */
  mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
    const track = $("#divTrack"), meter = $("#divMeter"), sec = $("#divisions");
    if (!track || !sec) return;
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: sec, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (s) => gsap.set(meter, { scaleX: s.progress }),
      },
    });
    gsap.from("#divTrack .div-card", { opacity: 0.35, scale: 0.94, stagger: 0.1, duration: 0.6, scrollTrigger: { trigger: sec, start: "top 60%", once: true } });
  });

  /* ===== Mobile: simple, short reveals instead of pinning ===== */
  mm.add("(max-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
    $$("#divTrack .div-card").forEach((c) => gsap.from(c, { y: 40, opacity: 0, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: c, start: "top 90%", once: true } }));
  });

  /* ===== Desktop pinned scroll needs native scroll if motion is reduced ===== */
  mm.add("(min-width: 961px) and (prefers-reduced-motion: reduce)", () => {
    const d = $("#divisions");
    if (!d) return;
    d.classList.add("native");
    return () => d.classList.remove("native");
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    $$(".steps li").forEach((li) => li.classList.add("on"));
    $$(".steps-line i").forEach((f) => { f.style.transform = "scaleY(1)"; });
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();

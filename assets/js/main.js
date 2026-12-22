/* =========================================================
   Miftahul Islam Tashfin · Portfolio interactions
   GSAP + ScrollTrigger for motion, Lenis for smooth scroll.
   Everything degrades to a static, readable page without JS.
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  // The owner wants the full motion design even when the OS asks for reduced motion.
  const motion = hasGsap;
  if (motion) root.classList.add('motion');
  let lenis = null;
  let pvOpen = false, pvFromClick = false, savedScroll = 0;

  /* ---------------- Project data ---------------- */
  const PROJECTS = {
    vaporhub: {
      title: 'Vapor Hub', kicker: '/Client project', chips: ['Client', 'Dubai, UAE', 'E-commerce'],
      lead: 'An online shop for a Dubai-based retail business, built on WordPress and WooCommerce with a custom theme, a full product catalog, WhatsApp ordering and cash or card on delivery.',
      meta: [['Role', 'Design & development'], ['Stack', 'WordPress, WooCommerce, PHP'], ['Type', 'Online store']],
      links: [['Visit vaporhub.ae', 'https://vaporhub.ae'], ['GitHub', 'https://github.com/tashfinn/VaporHub']],
      highlights: ['Custom WordPress theme designed around the brand', 'WooCommerce catalog with categories, flavour variations and a slide-out cart', 'Mobile-friendly checkout with cash or card on delivery', 'Store settings the owner can manage from the WordPress admin'],
      img: 'assets/img/work/vaporhub.jpg',
      gallery: ['assets/img/work/vaporhub-product.jpg', 'assets/img/work/vaporhub-mobile.jpg']
    },
    tonmoy: {
      title: 'Tonmoy Photography', kicker: '/Client project', chips: ['Client', 'Portfolio'],
      lead: 'A cinematic portfolio for a professional photographer, with a secure moderator dashboard for drag-and-drop uploads, categories and featured work.',
      meta: [['Role', 'Design & development'], ['Stack', 'Next.js, Framer Motion, MongoDB, Cloudinary'], ['Type', 'Portfolio + admin']],
      links: [['Visit tonmoyphotography.com', 'https://tonmoyphotography.com'], ['GitHub', 'https://github.com/tashfinn/Photography-Showcase']],
      highlights: ['Image-first, cinematic layouts with smooth motion', 'Admin panel to upload, reorder and feature photos', 'Images stored and optimised through Cloudinary', 'Categories from portraits and weddings to editorial work'],
      img: 'assets/img/work/tonmoy.jpg'
    },
    aaro: {
      title: 'AARO', kicker: '/Client project', chips: ['Client', 'Bangladesh', 'E-commerce'],
      lead: 'An online lifestyle store for a Bangladesh retail client, built end to end: storefront, admin panel, offers, coupons, orders, customer accounts and a scheduled catalog sync.',
      meta: [['Role', 'Full-stack development'], ['Stack', 'React, TypeScript, FastAPI, MongoDB'], ['Type', 'Online store']],
      links: [['Visit live site', 'https://aarostore.vercel.app'], ['GitHub', 'https://github.com/tashfinn/AARO']],
      highlights: ['Server-checked order pricing and coupons', 'Admin dashboard for products, offers and orders', 'Customer accounts with order history', 'Automatic product sync from the supplier store'],
      img: 'assets/img/work/aaro.jpg'
    },
    lumiere: {
      title: 'Lumiere', kicker: '/Client project', chips: ['Client', 'E-commerce'],
      lead: 'A full-stack e-commerce platform built for a client, with a modern storefront (search, filters, offers, cart and checkout) and a complete admin back office.',
      meta: [['Role', 'Full-stack development'], ['Stack', 'Next.js, Tailwind CSS, Express, MongoDB'], ['Type', 'Storefront + admin']],
      links: [['Visit lumiereog.com', 'https://www.lumiereog.com/'], ['GitHub', 'https://github.com/tashfinn/Lumiere']],
      highlights: ['Next.js storefront with search, filters and offers', 'Cart and checkout flow', 'Express and MongoDB API', 'Admin dashboard to run products, offers and orders'],
      img: 'assets/img/work/lumiere.jpg'
    },
    darksight: {
      title: 'DarkSight', kicker: '/Chrome extension', chips: ['Product', 'Chrome Web Store', 'AI'],
      lead: 'An AI-powered Chrome extension that detects and neutralises dark patterns on shopping sites, and blocks ads and trackers along the way.',
      meta: [['Role', 'Developer'], ['Stack', 'JavaScript, Manifest V3, LLMs, Ollama'], ['Where', 'Chrome Web Store']],
      links: [['Chrome Web Store', 'https://chromewebstore.google.com/detail/darksight/mnnemhahgmgloihobklbafgkjalkhddj'], ['Watch demo', 'https://youtu.be/QvUhCnfi37M'], ['GitHub', 'https://github.com/tashfinn/DarkSight']],
      highlights: ['Four-tier engine: text patterns, layout analysis, AI reasoning and AI vision', 'Detects 7 kinds of manipulative shopping tricks', 'Highlight, hide or rewrite deceptive elements', 'Works with local Ollama models or cloud AI', 'Built-in ad and tracker blocker'],
      img: 'assets/img/work/darksight.jpg'
    },
    codementor: {
      title: 'CodeMentor', kicker: '/VS Code extension', chips: ['Product', 'VS Code Marketplace', 'AI'],
      lead: 'A Socratic AI coding tutor for VS Code. Instead of handing out answers, it keeps pasted or AI-written code locked until the student passes a quiz, explains it back or predicts its output.',
      meta: [['Role', 'Lead developer'], ['Stack', 'TypeScript, VS Code API, LLM API'], ['Where', 'VS Code Marketplace']],
      links: [['VS Code Marketplace', 'https://marketplace.visualstudio.com/items?itemName=CodeMentorAI.codementor-learning-assistant'], ['GitHub', 'https://github.com/tashfinn/CodeMentor']],
      highlights: ['Code unlocks only after a quiz, an explanation or an output prediction', 'Hints revealed step by step instead of full answers', 'Tracks how independently the student is working', 'Published on the VS Code Marketplace'],
      img: 'assets/img/work/codementor.jpg'
    },
    shusthoshathi: {
      title: 'ShusthoShathi AI', kicker: '/Web app', chips: ['Web app', 'Healthcare', 'AI'],
      lead: 'A bilingual (Bangla and English) web app that helps one caregiver manage a whole family\'s medicines, doctor visits, health profiles and emergency contacts. A working prototype made by a team of five.',
      meta: [['Role', 'Project manager & prototype developer'], ['Stack', 'React, Node.js, Express, MongoDB, LLMs'], ['Type', 'Team project, prototype']],
      links: [['Live demo', 'https://shusthoshathi.vercel.app'], ['GitHub', 'https://github.com/tashfinn/shusthoshathi-ai']],
      highlights: ['Medicine schedules with in-app reminders and one-tap Taken or Missed', 'AI assistant for general health questions that does not diagnose or prescribe', 'Safety checks run before the AI model and send recognised emergencies to 999 and 16263', 'Family profiles, doctor appointments and one-tap emergency calling', 'Full Bangla and English interface, installable on phones as a PWA'],
      img: 'assets/img/work/shusthoshathi.jpg',
      gallery: ['assets/img/work/shusthoshathi-ai.jpg', 'assets/img/work/shusthoshathi-mobile.jpg']
    },
    ewu: {
      title: 'EWU ConnectED', kicker: '/Web app', chips: ['Web app', 'Community'],
      lead: 'A full-stack platform for East West University students and faculty to sign in, post updates, communicate and share academic resources, with secure login and media uploads.',
      meta: [['Role', 'Full-stack development'], ['Stack', 'React, Node.js, Express, MongoDB'], ['Type', 'Community platform']],
      links: [['Live demo', 'https://ewu-connected.vercel.app'], ['GitHub', 'https://github.com/tashfinn/ewu-connected']],
      highlights: ['Secure sign-in for students and faculty', 'Posts, updates and shared academic resources', 'Media uploads', 'REST API on Node.js and Express'],
      img: 'assets/img/work/ewu.jpg'
    },
    tictactoe: {
      title: 'TicTacToe Online', kicker: '/Web app', chips: ['Web app', 'Real-time'],
      lead: 'A real-time multiplayer game with random matchmaking and private rooms, where web players and Java desktop players meet in the same match.',
      meta: [['Role', 'Developer'], ['Stack', 'Node.js, WebSockets, Java Swing'], ['Type', 'Multiplayer game']],
      links: [['Play it', 'https://tictactoe-tashfin.vercel.app/'], ['GitHub', 'https://github.com/tashfinn/TicTacToe-Online']],
      highlights: ['Random matchmaking or private room codes', 'Real-time moves over WebSockets', 'Web and Java desktop clients in the same game'],
      img: 'assets/img/work/tictactoe.jpg'
    },
    mindquery: {
      title: 'MindQuery', kicker: '/Web app', chips: ['Web app', 'Serverless'],
      lead: 'A fast, serverless quiz app with randomised questions, a live timer, dark mode and a global leaderboard. It deploys automatically from GitHub to Vercel.',
      meta: [['Role', 'Developer'], ['Stack', 'JavaScript, Node.js, PostgreSQL (Neon), Vercel'], ['Type', 'Quiz app']],
      links: [['Play it', 'https://mindquery.vercel.app'], ['GitHub', 'https://github.com/tashfinn/mindquery']],
      highlights: ['Timed, randomised quizzes', 'Global leaderboard on a cloud Postgres database', 'Serverless functions with automatic deploys', 'Dark mode'],
      img: 'assets/img/work/mindquery.jpg'
    }
  };
  const ORDER = Object.keys(PROJECTS);

  /* ---------------- Text splitting ---------------- */
  function splitChars(el) {
    const text = el.textContent.trim();
    el.textContent = '';
    for (const c of text) {
      const outer = document.createElement('span');
      outer.className = 'ch';
      const inner = document.createElement('span');
      inner.textContent = c === ' ' ? ' ' : c;
      outer.appendChild(inner);
      el.appendChild(outer);
    }
  }
  function splitWords(el, wrap = true) {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const outer = document.createElement('span');
      if (wrap) {
        outer.className = 'w';
        const inner = document.createElement('span');
        inner.textContent = w;
        outer.appendChild(inner);
      } else {
        outer.className = 'wd';
        outer.textContent = w;
      }
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  }
  function splitRoll(el) {
    const t = el.textContent;
    el.innerHTML = '';
    const a = document.createElement('span'); a.className = 'roll__a'; a.textContent = t;
    const b = document.createElement('span'); b.className = 'roll__b'; b.textContent = t; b.setAttribute('aria-hidden', 'true');
    el.append(a, b);
  }
  $$('[data-split]').forEach(splitChars);
  $$('[data-split-title]').forEach(el => splitWords(el, true));
  $$('[data-words]').forEach(el => splitWords(el, false));
  $$('[data-roll]').forEach(splitRoll);

  /* ---------------- Fit hero name to width ---------------- */
  const name = $('.hero__name');
  function fitName() {
    if (!name) return;
    const width = name.clientWidth;
    $$('[data-fit]', name).forEach(line => {
      line.style.fontSize = '100px';
      line.style.width = 'max-content';
      const w = line.getBoundingClientRect().width;
      line.style.width = '';
      line.style.fontSize = (100 * width / w * 0.995) + 'px';
    });
    const big = $('.bigname__text');
    if (big) {
      const box = big.parentElement, cs = getComputedStyle(box);
      const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      big.style.fontSize = '100px';
      big.style.width = 'max-content';
      const bw = big.getBoundingClientRect().width;
      big.style.width = '';
      big.style.fontSize = (100 * avail / bw * 0.99) + 'px';
    }
  }
  fitName();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitName(); });

  /* ---------------- Theme (light / dark) ---------------- */
  const themeBtn = $('.theme-toggle');
  const metaThemes = $$('meta[name="theme-color"]');
  // Light is the default for everyone; only a click on the toggle is remembered
  function applyTheme(t, remember) {
    root.setAttribute('data-theme', t);
    if (remember) { try { localStorage.setItem('tf-theme-choice', t); } catch (e) {} }
    metaThemes.forEach(m => m.setAttribute('content', t === 'dark' ? '#0f0f0e' : '#f3f2ee'));
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (themeBtn) {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    themeBtn.addEventListener('click', e => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      const r = themeBtn.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      if (document.startViewTransition) {
        const vt = document.startViewTransition(() => applyTheme(next, true));
        vt.ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
            { duration: 900, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' }
          );
        }).catch(() => {});
      } else {
        root.classList.add('theme-anim');
        applyTheme(next, true);
        setTimeout(() => root.classList.remove('theme-anim'), 700);
      }
    });
  }

  // Project cards: the project's own site first (when it has one), then GitHub
  $$('.work .card[data-id]').forEach(card => {
    const p = PROJECTS[card.dataset.id];
    if (!p) return;
    const row = document.createElement('div');
    row.className = 'card__links';
    p.links.filter(([l]) => l !== 'Watch demo').forEach(([l, h], i) => {
      const a = document.createElement('a');
      a.href = h; a.target = '_blank'; a.rel = 'noopener';
      a.className = 'btn btn--card ' + (i ? 'btn--ghost' : 'btn--dark');
      const text = l.startsWith('Visit') ? 'Visit website' : l;
      a.setAttribute('aria-label', `${p.title}: ${text}`);
      a.innerHTML = `<span>${text}</span> <i class="arrow">↗</i>`;
      row.appendChild(a);
    });
    card.appendChild(row);
  });

  // Vertical skills marquee: duplicate each column for a seamless loop
  $$('.vmq__track').forEach(t => { t.innerHTML += t.innerHTML; });

  /* ---------------- Small things that never need GSAP ---------------- */
  const year = $('[data-year]'); if (year) year.textContent = new Date().getFullYear();
  const clock = $('[data-clock]');
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const tick = () => { if (clock) clock.textContent = fmt.format(new Date()) + ' GMT+6'; };
  tick(); setInterval(tick, 1000);

  $$('.copy-email').forEach(btn => {
    const label = $('.roll__a', btn), label2 = $('.roll__b', btn);
    const original = btn.dataset.email;
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(original); } catch (e) { window.location.href = 'mailto:' + original; return; }
      btn.classList.add('is-copied');
      if (label) { label.textContent = 'Copied to clipboard'; label2.textContent = 'Copied to clipboard'; }
      setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) { label.textContent = original; label2.textContent = original; }
      }, 1800);
    });
  });

  // Mobile menu
  const burger = $('.nav__burger');
  const setMenu = open => {
    root.classList.toggle('menu-open', open);
    burger && burger.setAttribute('aria-expanded', String(open));
    $('.menu').setAttribute('aria-hidden', String(!open));
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  burger && burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));

  // Filter glider (works without GSAP too)
  const filters = $('.filters');
  const glider = $('.filters__glider');
  function moveGlider() {
    const active = $('.filters__btn.is-active');
    if (!active || !glider) return;
    glider.style.width = active.offsetWidth + 'px';
    glider.style.transform = `translateX(${active.offsetLeft}px)`;
  }
  moveGlider();

  /* ---------------- No-motion fallback ---------------- */
  if (!motion) {
    const pre = $('.preloader'); if (pre) pre.remove();
    initFilters(null);
    initServices(null);
    initProjectView(null);
    initAnchors();
    window.addEventListener('resize', () => { fitName(); moveGlider(); });
    return;
  }

  /* =========================================================
     Motion
     ========================================================= */
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'expo.out' });

  // Smooth scroll
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  initAnchors();

  /* ---------------- Cursor ---------------- */
  const cursor = $('.cursor');
  if (finePointer && cursor) {
    root.classList.add('has-cursor');
    const ring = $('.cursor__ring'), label = $('.cursor__label');
    // The dot is a native CSS cursor (see style.css), so the system moves it with no delay.
    // The ring is placed straight on the pointer, with no easing.
    cursor.classList.add('is-hidden');
    window.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursor.classList.remove('is-hidden');
      const t = e.target;
      const view = t.closest && t.closest('[data-cursor]');
      const link = t.closest && t.closest('a, button, [data-spotlight]');
      const dark = t.closest && t.closest('.experience, .menu, .pv__cta, .svc__item.is-open, .card__link--more');
      cursor.classList.toggle('is-view', !!view);
      cursor.classList.toggle('is-link', !view && !!link);
      cursor.classList.toggle('is-dark', !!dark);
      if (view) label.textContent = view.dataset.cursor + ' ↗';
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
    document.addEventListener('mouseenter', () => cursor.classList.remove('is-hidden'));
  }

  /* ---------------- Magnetic ---------------- */
  function bindMagnetic(els) {
    if (!finePointer) return;
    els.forEach(el => {
      const xTo = gsap.quickTo(el, 'x', { duration: .6, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: .6, ease: 'power3' });
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * .3);
        yTo((e.clientY - r.top - r.height / 2) * .35);
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, .35)' });
      });
    });
  }
  bindMagnetic($$('[data-magnetic]'));
  const mouse = { x: -999, y: -999 };
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  /* ---------------- Preloader + hero intro ---------------- */
  let bloomPortrait = () => {};
  const pre = $('.preloader');
  const seen = sessionStorage.getItem('tf-seen') === '1';
  const counter = { v: 0 };
  const countEl = $('[data-count]');
  const bar = $('.preloader__bar span');

  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const imgReady = new Promise(res => {
    const img = $('.hero__img--mono');
    if (!img || img.complete) return res();
    img.addEventListener('load', res, { once: true });
    img.addEventListener('error', res, { once: true });
  });
  const minTime = new Promise(res => setTimeout(res, seen ? 300 : 1400));

  if (lenis) lenis.stop();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  gsap.set('.hero__line .ch > span', { yPercent: 105 });
  gsap.set('.curtain', { yPercent: 100 });

  const preTl = gsap.timeline();
  preTl.from('.preloader__name span', { yPercent: 110, duration: 1.1 })
       .from('.preloader__row', { opacity: 0, y: 12, duration: .8 }, '<.2');
  const countTween = gsap.to(counter, {
    v: 90, duration: seen ? .4 : 1.4, ease: 'power2.inOut',
    onUpdate: () => { countEl.textContent = Math.round(counter.v); gsap.set(bar, { scaleX: counter.v / 100 }); }
  });

  Promise.all([fontsReady, imgReady, minTime]).then(() => {
    fitName(); moveGlider();
    countTween.kill();
    gsap.to(counter, {
      v: 100, duration: .45, ease: 'power2.out',
      onUpdate: () => { countEl.textContent = Math.round(counter.v); gsap.set(bar, { scaleX: counter.v / 100 }); },
      onComplete: revealSite
    });
  });

  /* Rotating job titles: letters flip out upwards, the next title flips in from below */
  function rotateRoles() {
    const el = $('.hero__role');
    if (!el || !el.dataset.roles) return;
    const roles = el.dataset.roles.split('|');
    let idx = 0;
    const build = text => {
      const w = document.createElement('span');
      w.className = 'role__word';
      for (const c of text) {
        const s = document.createElement('span');
        s.className = 'role__ch';
        s.textContent = c === ' ' ? ' ' : c;
        w.appendChild(s);
      }
      return w;
    };
    el.textContent = '';
    let cur = build(roles[0]);
    el.appendChild(cur);
    const next = () => {
      // Only animate while the hero is on screen and the tab is visible
      if (document.hidden || el.getBoundingClientRect().bottom < 0) { gsap.delayedCall(2.8, next); return; }
      idx = (idx + 1) % roles.length;
      const old = cur, incoming = build(roles[idx]);
      gsap.timeline({ onComplete: () => gsap.delayedCall(1.5, next) })
        .to($$('.role__ch', old), { yPercent: -110, rotateX: 80, opacity: 0, duration: .28, stagger: .009, ease: 'power3.in' })
        .add(() => { old.remove(); el.appendChild(incoming); cur = incoming; })
        .fromTo($$('.role__ch', incoming), { yPercent: 110, rotateX: -80, opacity: 0, filter: 'blur(6px)' },
          { yPercent: 0, rotateX: 0, opacity: 1, filter: 'blur(0px)', duration: .55, stagger: .013, ease: 'expo.out' });
    };
    gsap.delayedCall(.1, next);
  }

  function scramble(el, delay = 0) {
    if (!el) return;
    const finalText = el.textContent;
    const glyphs = '!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const o = { p: 0 };
    el.setAttribute('aria-label', finalText);
    gsap.to(o, { p: 1, duration: 1.4, delay, ease: 'power2.out',
      onUpdate: () => {
        const n = Math.floor(o.p * finalText.length);
        let out = '';
        for (let i = 0; i < finalText.length; i++) {
          const ch = finalText[i];
          if (i < n || ch === ' ') out += ch;
          else out += glyphs[(Math.random() * glyphs.length) | 0];
        }
        el.textContent = out;
      },
      onComplete: () => { el.textContent = finalText; } });
  }

  function revealSite() {
    sessionStorage.setItem('tf-seen', '1');
    const tl = gsap.timeline({
      onComplete: () => { pre.remove(); if (lenis) lenis.start(); ScrollTrigger.refresh(); routeFromHash(true); }
    });
    const desktop = window.innerWidth > 900;
    tl.to('.preloader__inner', { yPercent: -40, opacity: 0, duration: .6, ease: 'power3.in' })
      .to('.preloader__cols i', { yPercent: -100, duration: 1.1, stagger: { each: .07, from: 'center' }, ease: 'expo.inOut' }, '-=.15')
      .addLabel('in', '-=.75')
      .fromTo('.hero__orb', { scale: .2, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.4, ease: 'expo.out' }, 'in')
      .fromTo('.hero__ring', { scale: .5, opacity: 0, rotate: -120 }, { scale: 1, opacity: 1, rotate: 0, duration: 2.6, ease: 'expo.out' }, 'in+=.15')
      .fromTo('.hero__line--outline .ch > span', { yPercent: 110, rotateX: -90 }, { yPercent: 0, rotateX: 0, duration: 1.4, stagger: { each: .03, from: 'center' } }, 'in')
      .fromTo('.hero__line--solid .ch > span', { yPercent: 110, rotateX: -90 }, { yPercent: 0, rotateX: 0, duration: 1.4, stagger: { each: .055, from: 'center' } }, 'in+=.12')
      .fromTo('.hero__portrait', { opacity: 1, yPercent: desktop ? 100 : 60, scale: 1.08 }, { yPercent: 0, scale: 1, duration: 2, ease: 'expo.out' }, 'in+=.3')
      .add(() => bloomPortrait(), 'in+=1.3')
      .fromTo('.nav__inner', { opacity: 0, yPercent: -120 }, { opacity: 1, yPercent: 0, duration: 1.2 }, 'in+=.5')
      .fromTo('.nav__inner > *, .nav__links > a', { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: .9, stagger: .05 }, 'in+=.75')
      .fromTo('[data-hero-fade]', { opacity: 0, y: 40, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: .09, clearProps: 'filter' }, 'in+=.7')
      .add(() => { scramble($('.hero__role')); gsap.delayedCall(2.8, rotateRoles); }, 'in+=.75')
      .fromTo('.hero__social li', { opacity: 0, x: 60, rotate: 6 }, { opacity: 1, x: 0, rotate: 0, duration: 1.2, stagger: .07, clearProps: 'transform' }, 'in+=.85');
  }

  /* ---------------- Hero: scroll + pointer ---------------- */
  const isDesktop = () => window.innerWidth > 900;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const t = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    t.to('.hero__name', { yPercent: -28, scale: .92, opacity: .25, ease: 'none' }, 0)
     .to('.hero__portrait', { yPercent: 10, scale: .94, ease: 'none' }, 0)
     .to('.hero__intro, .hero__social', { y: -60, opacity: 0, ease: 'none' }, 0)
     .to('.hero__ring', { scale: 1.35, rotate: 60, opacity: 0, ease: 'none' }, 0)
     .to('.hero__orb', { scale: 1.3, ease: 'none' }, 0);
  });

  // Pointer parallax on the name lines
  if (finePointer) {
    const lines = $$('.hero__line');
    const toX = lines.map(l => gsap.quickTo(l, 'x', { duration: 1.2, ease: 'power3' }));
    $('.hero').addEventListener('mousemove', e => {
      const nx = e.clientX / window.innerWidth - .5;
      toX.forEach((f, i) => f(nx * (i ? -26 : 18)));
    });
  }

  // The orb drifts with the pointer
  if (finePointer) {
    const ox = gsap.quickTo('.hero__orb span', 'x', { duration: 1.6, ease: 'power3' });
    const oy = gsap.quickTo('.hero__orb span', 'y', { duration: 1.6, ease: 'power3' });
    $('.hero').addEventListener('mousemove', e => {
      ox((e.clientX / innerWidth - .5) * 80); oy((e.clientY / innerHeight - .5) * 50);
    });
  }

  // Colour spotlight on the portrait
  const portrait = $('.hero__portrait');
  const colorImg = $('.hero__img--color');
  if (portrait && colorImg) {
    const spot = { r: 0 };
    const setR = () => colorImg.style.setProperty('--r', spot.r + 'px');
    const setPos = (x, y) => { colorImg.style.setProperty('--mx', x + 'px'); colorImg.style.setProperty('--my', y + 'px'); };
    // Intro: the photo warms up to full colour, then settles back to black and white
    bloomPortrait = () => {
      if (spot.r > 0) return;
      setPos(portrait.offsetWidth / 2, portrait.offsetHeight / 2);
      colorImg.style.setProperty('--r', (portrait.offsetHeight * 2) + 'px');
      gsap.timeline({ onComplete: () => { if (spot.r === 0) setR(); gsap.set(colorImg, { opacity: 1 }); } })
        .fromTo(colorImg, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.inOut' })
        .to(colorImg, { opacity: 0, duration: 1.4, ease: 'power2.inOut' }, '+=.9');
    };
    if (finePointer) {
      // The photo is a rectangle with see-through corners that overlap the big letters.
      // Read its outline once, so only the visible photo reacts to the pointer, and the
      // letters beside it react everywhere they can be seen.
      const hero = $('.hero'), heroName = $('.hero__name'), mono = $('.hero__img--mono');
      const MW = 240, MH = 298;
      let mask = null, onPhoto = false, hot = null;
      const readMask = () => {
        try {
          const c = document.createElement('canvas');
          c.width = MW; c.height = MH;
          const x = c.getContext('2d', { willReadFrequently: true });
          x.drawImage(mono, 0, 0, MW, MH);
          mask = x.getImageData(0, 0, MW, MH).data;
        } catch (err) { mask = null; }
      };
      if (mono.complete && mono.naturalWidth) readMask(); else mono.addEventListener('load', readMask, { once: true });
      heroName.classList.add('is-precise');
      portrait.style.pointerEvents = 'none';

      const setPhoto = on => {
        if (on === onPhoto) return;
        onPhoto = on;
        gsap.to(spot, on
          ? { r: Math.max(150, portrait.offsetWidth * .3), duration: .9, ease: 'power3.out', onUpdate: setR, overwrite: true }
          : { r: 0, duration: .7, ease: 'power3.inOut', onUpdate: setR, overwrite: true });
      };
      const setHot = letter => {
        if (letter === hot) return;
        if (hot) hot.classList.remove('is-hot');
        hot = letter;
        if (!hot) return;
        hot.classList.add('is-hot');
        gsap.fromTo(hot, { skewX: -18, scaleY: .9 }, { skewX: 0, scaleY: 1, duration: 1.3, ease: 'elastic.out(1, .3)', overwrite: 'auto' });
      };
      hero.addEventListener('mousemove', e => {
        const r = portrait.getBoundingClientRect();
        const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
        const inBox = u >= 0 && u < 1 && v >= 0 && v < 1;
        const covered = !!e.target.closest('.hero__intro, .hero__social');
        const solid = inBox && !covered && (!mask || mask[(Math.floor(v * MH) * MW + Math.floor(u * MW)) * 4 + 3] > 60);
        const box = !solid && e.target.closest('.hero__line .ch');
        // The photo scales on scroll, so convert to its unscaled size
        if (solid) setPos(u * portrait.offsetWidth, v * portrait.offsetHeight);
        if (cursor && (solid || onPhoto)) cursor.classList.toggle('is-link', solid || !!e.target.closest('a, button'));
        setPhoto(solid);
        setHot(box ? box.firstElementChild : null);
      }, { passive: true });
      hero.addEventListener('mouseleave', () => { setPhoto(false); setHot(null); });
    } else {
      // Touch: tap to bloom into full colour
      let on = false;
      portrait.addEventListener('click', e => {
        const r = portrait.getBoundingClientRect();
        setPos(e.clientX - r.left, e.clientY - r.top);
        on = !on;
        gsap.to(spot, { r: on ? portrait.offsetHeight * 1.5 : 0, duration: 1.2, ease: 'power3.inOut', onUpdate: setR });
      });
    }
  }

  /* ---------------- Nav state ---------------- */
  const nav = $('.nav');
  let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle('is-scrolled', y > 40);
    if (!root.classList.contains('menu-open')) nav.classList.toggle('is-hidden', y > lastY && y > 400);
    lastY = y;
  };
  if (lenis) lenis.on('scroll', e => onScroll(e.scroll)); else window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });

  ScrollTrigger.create({
    trigger: '.experience', start: 'top 40px', end: 'bottom 40px',
    toggleClass: { targets: nav, className: 'is-dark' }
  });

  /* ---------------- Marquees (scroll-velocity aware) ---------------- */
  const marquees = [];
  function marquee(track, speed) {
    track.innerHTML += track.innerHTML; // duplicate for a seamless loop
    marquees.push(gsap.to(track, { xPercent: -50, duration: speed, ease: 'none', repeat: -1 }));
  }
  let vel = 0, dirSign = 1, ts = 1;
  if (lenis) lenis.on('scroll', e => { vel = e.velocity || 0; if (Math.abs(vel) > .3) dirSign = vel < 0 ? -1 : 1; });
  gsap.ticker.add(() => {
    const target = dirSign * (1 + Math.min(Math.abs(vel) / 6, 5));
    ts += (target - ts) * .08;
    vel *= .9;
    marquees.forEach(t => t.timeScale(ts));
  });
  const mt = $('.marquee__track'); if (mt) marquee(mt, 28);
  const ct = $('.contact__track'); if (ct) marquee(ct, 30);

  /* ---------------- Section heads ---------------- */
  $$('.section__head').forEach(head => {
    const words = $$('.section__title .w > span', head);
    if (words.length) {
      gsap.fromTo(words, { yPercent: 110, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 1.3, stagger: .08,
        scrollTrigger: { trigger: head, start: 'top 85%' } });
    }
    const wm = $('.watermark', head);
    if (wm) {
      const center = head.classList.contains('section__head--center');
      // Keep the vertical offset in percent so it stays right when the window is resized
      gsap.set(wm, { x: 0, y: 0, yPercent: -58 });
      gsap.fromTo(wm, { xPercent: center ? -44 : -4, opacity: 0 }, { xPercent: center ? -56 : 8, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: head, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });
  $$('.contact__title').forEach(t => {
    gsap.fromTo($$('.w > span', t), { yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: .07,
      scrollTrigger: { trigger: t, start: 'top 85%' } });
  });

  /* ---------------- About statement (scrubbed word reveal) ---------------- */
  const words = $$('.about__statement .wd');
  if (words.length) {
    gsap.to(words, { opacity: 1, ease: 'none', stagger: .1,
      scrollTrigger: { trigger: '.about__statement', start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
  }

  /* ---------------- Counters ---------------- */
  $$('[data-counter]').forEach(el => {
    const end = +el.dataset.counter; const o = { v: 0 };
    el.textContent = '0';
    gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out',
      onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(2, '0'); },
      scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  /* ---------------- Generic reveals ---------------- */
  gsap.set('[data-reveal]', { opacity: 0, y: 50 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, stagger: .08, overwrite: true, clearProps: 'transform' })
  });

  /* ---------------- Work cards ---------------- */
  function revealCards(cards) {
    cards.forEach((card, i) => {
      const media = $('.card__media', card), img = $('.card__media img', card), body = $$('.card__body, .card__links', card);
      gsap.set(card, { opacity: 1 });
      if (!media) {
        gsap.fromTo(card, { clipPath: 'inset(100% 0% 0% 0% round 22px)', y: 60 }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', y: 0, duration: 1.3, ease: 'expo.inOut', delay: (i % 2) * .1,
          scrollTrigger: { trigger: card, start: 'top 94%', once: true } });
        return;
      }
      const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 94%', once: true } });
      tl.fromTo(media, { clipPath: 'inset(100% 0% 0% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.1, ease: 'expo.inOut', delay: (i % 2) * .1 })
        .fromTo(img, { scale: 1.35 }, { scale: 1.001, duration: 1.8, ease: 'expo.out' }, '<.2')
        .fromTo(body, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1 }, '<.3');
    });
  }
  const cards = $$('.work .card');
  revealCards(cards);

  // Subtle 3D tilt + inner parallax on hover
  if (finePointer) {
    cards.forEach(card => {
      const link = $('.card__link', card), img = $('.card__media img', card);
      const rx = gsap.quickTo(link, 'rotationX', { duration: .8, ease: 'power3' });
      const ry = gsap.quickTo(link, 'rotationY', { duration: .8, ease: 'power3' });
      const noop = () => {};
      const ix = img ? gsap.quickTo(img, 'xPercent', { duration: 1, ease: 'power3' }) : noop;
      const iy = img ? gsap.quickTo(img, 'yPercent', { duration: 1, ease: 'power3' }) : noop;
      gsap.set(link, { transformPerspective: 1200 });
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
        ry(nx * 5); rx(-ny * 5); ix(-nx * 3); iy(-ny * 3);
      });
      card.addEventListener('mouseleave', () => { rx(0); ry(0); ix(0); iy(0); if (img) gsap.to(img, { scale: 1.001, duration: 1.1, ease: 'expo.out', overwrite: 'auto' }); });
      card.addEventListener('mouseenter', () => { if (img) gsap.to(img, { scale: 1.08, duration: 1.1, ease: 'expo.out', overwrite: 'auto' }); });
    });
  }

  initFilters(gsap);
  initServices(gsap);

  /* ---------------- Floating hover previews ---------------- */
  function floatPreview(rows, preview) {
    if (!finePointer || !preview) return;
    const img = $('img', preview);
    const xTo = gsap.quickTo(preview, 'x', { duration: .7, ease: 'power3' });
    const yTo = gsap.quickTo(preview, 'y', { duration: .7, ease: 'power3' });
    const rTo = gsap.quickTo(preview, 'rotation', { duration: .9, ease: 'power3' });
    let px = 0;
    rows.forEach(row => {
      if (!row.dataset.img) return;
      row.addEventListener('mouseenter', () => {
        if (row.classList.contains('is-open')) return;
        img.src = row.dataset.img;
        if (gsap.getProperty(preview, 'opacity') < .05) gsap.set(preview, { x: mouse.x + 30, y: mouse.y - preview.offsetHeight / 2, rotation: 0 });
        gsap.to(preview, { opacity: 1, scale: 1, duration: .6, ease: 'expo.out', overwrite: 'auto' });
      });
      row.addEventListener('mouseleave', () => gsap.to(preview, { opacity: 0, scale: .6, duration: .5, ease: 'power3.out', overwrite: 'auto' }));
      row.addEventListener('mousemove', e => {
        if (row.classList.contains('is-open')) { gsap.to(preview, { opacity: 0, scale: .6, duration: .3, overwrite: 'auto' }); return; }
        xTo(e.clientX + 30); yTo(e.clientY - preview.offsetHeight / 2);
        rTo(gsap.utils.clamp(-12, 12, (e.clientX - px) * .8)); px = e.clientX;
      });
    });
    // Hide the preview when scrolling moves its row out from under a still pointer
    const check = () => {
      if (gsap.getProperty(preview, 'opacity') < .05) return;
      const el = document.elementFromPoint(mouse.x, mouse.y);
      const row = el && rows.find(r => r.contains(el));
      if (!row || row.classList.contains('is-open')) gsap.to(preview, { opacity: 0, scale: .6, duration: .4, overwrite: 'auto' });
    };
    if (lenis) lenis.on('scroll', check); else window.addEventListener('scroll', check, { passive: true });
  }
  floatPreview($$('.svc__item'), $('.services .float-preview'));
  floatPreview($$('.xp__row'), $('.experience .float-preview'));

  /* ---------------- Experience: expanding dark card ---------------- */
  gsap.fromTo('.experience__bg',
    { clipPath: 'inset(0% 5% 0% 5% round 48px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: '.experience', start: 'top 95%', end: 'top 15%', scrub: true } });

  /* ---------------- Contact ---------------- */
  gsap.fromTo('.contact__blobs', { scale: .7, opacity: 0 }, { scale: 1, opacity: .9, ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 30%', scrub: true } });

  /* ---------------- Scroll progress ---------------- */
  gsap.to('.progress span', { scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: .3 } });

  /* ---------------- Marquee skew with scroll velocity ---------------- */
  const skewEls = $$('.marquee, .contact__marquee');
  const skewTo = skewEls.map(el => gsap.quickTo(el, 'skewX', { duration: .6, ease: 'power3' }));
  if (lenis) lenis.on('scroll', e => { const k = gsap.utils.clamp(-8, 8, (e.velocity || 0) * -.35); skewTo.forEach(f => f(k)); });
  gsap.ticker.add(() => { if (Math.abs(vel) < .2) skewTo.forEach(f => f(0)); });

  /* ---------------- Big footer name ---------------- */
  const big = $$('.bigname .ch > span');
  if (big.length) {
    gsap.fromTo(big, { yPercent: 110, rotate: 8 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: .06, ease: 'expo.out',
      scrollTrigger: { trigger: '.bigname', start: 'top 92%' } });
  }

  /* ---------------- About card tilt + parallax ---------------- */
  $$('[data-tilt]').forEach(el => {
    if (!finePointer) return;
    const rx = gsap.quickTo(el, 'rotationX', { duration: .8, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: .8, ease: 'power3' });
    gsap.set(el, { transformPerspective: 1000 });
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - .5) * 8); rx(-((e.clientY - r.top) / r.height - .5) * 8);
    });
    el.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
  $$('.about__chips li').forEach((li, i) => gsap.set(li, { transformOrigin: i % 2 ? 'left center' : 'right center' }));
  const chips = $$('.about__chips li');
  if (chips.length) {
    gsap.fromTo(chips, { opacity: 0, y: 30, scale: .8 }, { opacity: 1, y: 0, scale: 1, duration: .9, stagger: .05, ease: 'back.out(2)', clearProps: 'transform',
      scrollTrigger: { trigger: '.about__chips', start: 'top 92%' } });
  }

  /* ---------------- About avatar: clip reveal ---------------- */
  const av = $('.about__avatar');
  if (av) {
    gsap.fromTo(av, { clipPath: 'inset(100% 0% 0% 0% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.4, ease: 'expo.inOut',
      scrollTrigger: { trigger: '.about__card', start: 'top 85%' } });
    gsap.fromTo($('img', av), { yPercent: 30, scale: 1.2 }, { yPercent: 0, scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform',
      scrollTrigger: { trigger: '.about__card', start: 'top 85%' } });
  }

  /* ---------------- Services rows slide up ---------------- */
  const svcs = $$('.svc__item');
  if (svcs.length) {
    gsap.fromTo(svcs, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, stagger: .1, ease: 'expo.out', clearProps: 'transform',
      scrollTrigger: { trigger: '.svc', start: 'top 88%' } });
  }

  /* ---------------- Marquee drifts in ---------------- */
  gsap.fromTo('.marquee__track', { x: 240 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'top 40%', scrub: true } });

  /* ---------------- Stats: stagger up ---------------- */
  const stats = $$('.stat');
  if (stats.length) {
    gsap.fromTo(stats, { y: 80, opacity: 0, rotate: (i) => (i % 2 ? 3 : -3) }, { y: 0, opacity: 1, rotate: 0, duration: 1.3, stagger: .1, ease: 'expo.out', clearProps: 'transform',
      scrollTrigger: { trigger: '.about__grid', start: 'top 88%' } });
  }

  /* ---------------- Experience rows slide in ---------------- */
  const xps = $$('.xp__row, .edu');
  if (xps.length) {
    xps.forEach(row => gsap.fromTo(row, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 1.2, ease: 'expo.out', clearProps: 'transform',
      scrollTrigger: { trigger: row, start: 'top 92%' } }));
  }

  /* ---------------- Project view ---------------- */
  initProjectView(gsap);

  // Keep layout-dependent things right
  let rT;
  window.addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => { fitName(); moveGlider(); ScrollTrigger.refresh(); }, 150);
  });

  /* =========================================================
     Shared modules (work with or without GSAP)
     ========================================================= */
  function initAnchors() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (href.startsWith('#work/')) return; // handled by project view
      const target = href === '#top' || href === '#' ? 0 : $(href);
      if (target === null) return;
      e.preventDefault();
      if (root.classList.contains('menu-open')) setMenu(false);
      if (document.querySelector('.pv.is-open')) { closeProject(() => scrollToTarget(target)); return; }
      scrollToTarget(target);
    });
  }
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { duration: 1.6, offset: 0, easing: t => 1 - Math.pow(1 - t, 4) });
    else if (target === 0) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  function initFilters(g) {
    if (!filters) return;
    const all = $$('.work .card');
    let busy = false;
    $$('.filters__btn', filters).forEach(btn => {
      btn.addEventListener('click', () => {
        if (busy || btn.classList.contains('is-active')) return;
        $$('.filters__btn', filters).forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
        moveGlider();
        const f = btn.dataset.filter;
        const show = c => f === 'all' || c.dataset.cat === f || c.dataset.cat === 'more';
        if (!g) { all.forEach(c => c.classList.toggle('is-hidden', !show(c))); return; }
        busy = true;
        const visible = all.filter(c => !c.classList.contains('is-hidden'));
        g.to(visible, { opacity: 0, y: 30, scale: .97, duration: .35, stagger: .03, ease: 'power2.in', onComplete: () => {
          all.forEach(c => c.classList.toggle('is-hidden', !show(c)));
          const next = all.filter(show);
          g.set(next.map(c => $('.card__media', c)).filter(Boolean), { clipPath: 'inset(0% 0% 0% 0% round 14px)' });
          g.set(next.flatMap(c => $$('.card__body, .card__links', c)), { opacity: 1, y: 0 });
          g.fromTo(next, { opacity: 0, y: 60, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: 1, stagger: .07, ease: 'expo.out',
            onComplete: () => { busy = false; } });
          window.ScrollTrigger && window.ScrollTrigger.refresh();
        } });
      });
    });
  }

  function initServices(g) {
    $$('.svc__item').forEach(item => {
      const head = $('.svc__head', item), panel = $('.svc__panel', item);
      head.addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        $$('.svc__item.is-open').forEach(o => { if (o !== item) toggle(o, false); });
        toggle(item, open);
      });
      function toggle(it, open) {
        const p = $('.svc__panel', it), h = $('.svc__head', it);
        it.classList.toggle('is-open', open);
        h.setAttribute('aria-expanded', String(open));
        if (!g) { p.style.height = open ? 'auto' : '0px'; return; }
        const img = $('img', p);
        if (open) {
          g.fromTo(p, { height: 0 }, { height: 'auto', duration: .9, ease: 'expo.out', onComplete: () => window.ScrollTrigger.refresh() });
          g.fromTo(img, { opacity: 0, y: 40, rotation: 10, scale: .85 }, { opacity: 1, y: 0, rotation: 3, scale: 1, duration: 1.1, delay: .1, ease: 'expo.out' });
          g.fromTo($$('p, .tags li', p), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .8, stagger: .04, delay: .1 });
        } else {
          g.to(p, { height: 0, duration: .6, ease: 'expo.inOut', onComplete: () => window.ScrollTrigger.refresh() });
        }
      }
    });
  }

  /* ---------------- Project view ---------------- */
  function initProjectView(g) {
    const pv = $('.pv');
    document.addEventListener('click', e => {
      const link = e.target.closest('a[href^="#work/"]');
      if (!link) return;
      e.preventDefault();
      const id = link.getAttribute('href').split('/')[1];
      if (!PROJECTS[id]) return;
      history.pushState({ pv: id }, '', '#work/' + id);
      pvFromClick = true;
      openProject(id);
    });
    $('.pv__back').addEventListener('click', () => {
      if (pvFromClick && history.state && history.state.pv) history.back();
      else { history.replaceState(null, '', location.pathname + '#work'); closeProject(); }
    });
    window.addEventListener('popstate', () => routeFromHash(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && pvOpen) $('.pv__back').click(); });
    // Parallax on the big image inside the view
    $('.pv__scroll').addEventListener('scroll', e => {
      const hero = $('.pv__hero img', pv);
      if (!hero || reduced) return;
      const y = e.target.scrollTop;
      hero.style.transform = `translateY(${Math.max(-40, y * -0.04)}px) scale(1.12)`;
    }, { passive: true });
    if (!g) routeFromHash(true);
  }

  function routeFromHash(initial) {
    const m = location.hash.match(/^#work\/([\w-]+)/);
    if (m && PROJECTS[m[1]]) { if (initial) pvFromClick = false; openProject(m[1]); }
    else if (pvOpen) closeProject();
  }

  function renderProject(id) {
    const p = PROJECTS[id];
    const idx = ORDER.indexOf(id);
    const more = [ORDER[(idx + 1) % ORDER.length], ORDER[(idx + 2) % ORDER.length]];
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const links = p.links.map(([l, h], i) => `<a href="${h}" target="_blank" rel="noopener" class="btn ${i ? 'btn--ghost' : 'btn--dark'}" data-magnetic><span>${esc(l)}</span> <i class="arrow">↗</i></a>`).join('');
    const titleWords = p.title.split(' ').map(w => `<span class="w"><span>${esc(w)}</span></span>`).join(' ');
    const gallery = p.gallery ? `<div class="pv__gallery">${p.gallery.map(src => `<img src="${src}" alt="${esc(p.title)} screen" loading="lazy">`).join('')}</div>` : '';
    const moreCards = more.map(mid => {
      const q = PROJECTS[mid];
      return `<article class="card"><a href="#work/${mid}" class="card__link" data-cursor="View">
        <div class="card__media"><span class="chip chip--float">${esc(q.chips[0])}</span><img src="${q.img}" alt="${esc(q.title)}" loading="lazy"></div>
        <div class="card__body"><h3 class="card__title">${esc(q.title)} <span>${esc(q.kicker.replace('/', '· '))}</span></h3></div></a></article>`;
    }).join('');
    return `
      <div class="pv__head">
        <div>
          <div class="pv__chips">${p.chips.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>
          <h2 class="pv__title" id="pv-title">${titleWords} <small>${esc(p.kicker)}</small></h2>
          <p class="pv__lead">${esc(p.lead)}</p>
          <div class="pv__actions">${links}<a href="#contact" class="btn btn--ghost"><span>Work with me</span></a></div>
        </div>
        <dl class="pv__meta">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
      <div class="pv__hero"><img src="${p.img}" alt="${esc(p.title)} preview"></div>
      <div class="pv__body">
        <h3>/Highlights</h3>
        <ul class="pv__list">${p.highlights.map((h, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${esc(h)}</li>`).join('')}</ul>
      </div>
      ${gallery}
      <div class="pv__more">
        <div class="section__head section__head--center"><h3 class="section__title">/More Work</h3></div>
        <div class="work__grid">${moreCards}</div>
        <div class="pv__cta">
          <span class="pill pill--status"><span class="dot"></span><span>Available for work</span></span>
          <h3>Have a project in mind?</h3>
          <a href="mailto:mwtsfn@gmail.com" class="btn btn--dark btn--lg"><span>Email me</span> <i class="arrow">↗</i></a>
        </div>
      </div>`;
  }

  function openProject(id) {
    const pv = $('.pv'), content = $('.pv__content'), scroller = $('.pv__scroll');
    const g = motion ? window.gsap : null;
    const fill = () => {
      content.innerHTML = renderProject(id);
      scroller.scrollTop = 0;
      pv.classList.add('is-open');
      pv.setAttribute('aria-hidden', 'false');
      document.title = PROJECTS[id].title + ' | Miftahul Islam Tashfin';
    };
    if (!pvOpen) savedScroll = window.scrollY;
    pvOpen = true;
    if (lenis) lenis.stop();
    root.style.overflow = 'hidden';
    if (!g) { fill(); $('.pv').focus(); return; }
    const curtain = $('.curtain');
    g.timeline()
      .set(curtain, { yPercent: 100 })
      .to(curtain, { yPercent: 0, duration: .7, ease: 'expo.inOut' })
      .add(() => {
        fill();
        g.set($$('.pv__title .w > span', content), { yPercent: 110 });
        g.set($$('.pv__chips .chip, .pv__lead, .pv__actions > *, .pv__meta > div, .pv__title small', content), { opacity: 0, y: 24 });
        g.set($('.pv__hero', content), { clipPath: 'inset(30% 8% 0% 8% round 26px)', opacity: 0 });
        g.timeline({ delay: .45 })
          .to($$('.pv__title .w > span', content), { yPercent: 0, duration: 1.2, stagger: .06 })
          .to($$('.pv__chips .chip, .pv__lead, .pv__actions > *, .pv__meta > div, .pv__title small', content), { opacity: 1, y: 0, duration: 1, stagger: .05 }, '<.1')
          .to($('.pv__hero', content), { clipPath: 'inset(0% 0% 0% 0% round 26px)', opacity: 1, duration: 1.5, ease: 'expo.inOut' }, '<.1')
          .add(() => $('.pv').focus({ preventScroll: true }));
        bindMagnetic($$('[data-magnetic]', content));
      })
      .to(curtain, { yPercent: -100, duration: .8, ease: 'expo.inOut' });
  }

  function closeProject(after) {
    const pv = $('.pv');
    const g = motion ? window.gsap : null;
    const done = () => {
      pv.classList.remove('is-open');
      pv.setAttribute('aria-hidden', 'true');
      root.style.overflow = '';
      document.title = 'Miftahul Islam Tashfin | Software Engineer & Full-Stack Web Developer';
      window.scrollTo(0, savedScroll);
      if (lenis) { lenis.scrollTo(savedScroll, { immediate: true }); lenis.start(); }
      pvOpen = false;
      if (typeof after === 'function') after();
    };
    if (!g) { done(); return; }
    const curtain = $('.curtain');
    g.timeline()
      .set(curtain, { yPercent: 100 })
      .to(curtain, { yPercent: 0, duration: .65, ease: 'expo.inOut' })
      .add(done)
      .to(curtain, { yPercent: -100, duration: .8, ease: 'expo.inOut' });
  }
})();

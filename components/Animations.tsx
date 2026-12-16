'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const q = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll<T>(s));
const one = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  r.querySelector<T>(s);

export default function Animations() {
  const pathname = usePathname();
  const router = useRouter();
  const firstLoad = useRef(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 768px)').matches;

    /* ---------- Lenis smooth scroll ---------- */
    const lenis = new Lenis({ lerp: reduced ? 1 : 0.09, wheelMultiplier: 1, smoothWheel: !reduced });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const cleanups: Array<() => void> = [];
    const on = (el: Element | Window | Document, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    };

    /* ---------- aria-current ---------- */
    q<HTMLAnchorElement>('.Navigation_link, .FooterLegal_link').forEach((a) => {
      const href = a.getAttribute('href') || '';
      const norm = (p: string) => (p.endsWith('/') ? p : p + '/');
      if (norm(href) === norm(pathname)) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    /* ---------- Loader / intro ---------- */
    const loaderBg = one('.Loader_background');
    const loaderProgress = one('.Loader_progress');
    const loaderBar = loaderProgress?.querySelector('div');
    if (firstLoad.current) {
      firstLoad.current = false;
      const tl = gsap.timeline();
      if (loaderProgress && loaderBar) {
        tl.set(loaderProgress, { opacity: 1 })
          .fromTo(loaderBar, { scaleX: 0 }, { scaleX: 1, duration: reduced ? 0.1 : 0.9, ease: 'power2.inOut' })
          .to(loaderProgress, { opacity: 0, duration: 0.3 }, '-=0.1');
      }
      if (loaderBg) tl.to(loaderBg, { opacity: 0, duration: reduced ? 0.1 : 0.9, ease: 'power2.inOut' }, '-=0.35');
      const heroTitle = one('.BlockHero_title');
      if (heroTitle) tl.from(heroTitle, { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out' }, '-=0.55');
      const welcomeImg = one('.BlockWelcome_image');
      if (welcomeImg) tl.fromTo(welcomeImg, { scale: reduced ? 1 : 1.28 }, { scale: 1, duration: reduced ? 0.1 : 2.4, ease: 'power3.out' }, '-=0.75');
      const welcomeHead = one('.BlockWelcome_head');
      if (welcomeHead) tl.from(welcomeHead, { opacity: 0, duration: 1.2, ease: 'power2.out' }, '-=0.6');
    } else {
      if (loaderBg) gsap.to(loaderBg, { opacity: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.05 });
      const heroTitle = one('.BlockHero_title');
      if (heroTitle) gsap.from(heroTitle, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.25 });
    }

    /* ---------- Header theme + welcome header handoff ---------- */
    const header = one('.Header');
    const headerWrapper = one('.Header_wrapper');
    const welcome = one('.BlockWelcome');
    const setHeaderColor = (c: string) => headerWrapper?.setAttribute('data-color', c);
    if (header && !welcome) {
      gsap.set(header, { opacity: 1, clearProps: 'pointerEvents' });
      header.style.pointerEvents = '';
    }
    if (welcome && header) {
      gsap.set(header, { opacity: 0, pointerEvents: 'none' });
      ScrollTrigger.create({
        trigger: welcome,
        start: 'top top',
        end: '+=200%',
        onUpdate: (self) => {
          const show = self.progress > 0.8;
          gsap.to(header, { opacity: show ? 1 : 0, duration: 0.4, overwrite: 'auto' });
          header.style.pointerEvents = show ? '' : 'none';
          if (show) setHeaderColor('black');
        },
      });
    }
    const updateHeaderColor = () => {
      if (document.body.classList.contains('menu-open')) return;
      if (welcome && window.scrollY < window.innerHeight * 1.55) return;
      const secs = q<HTMLElement>('main section[data-layout-theme], footer section[data-layout-theme]');
      const active = [...secs].reverse().find((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= 46 && r.bottom >= 46;
      });
      if (active) setHeaderColor(active.dataset.layoutTheme === 'dark' ? 'white' : 'black');
    };
    lenis.on('scroll', updateHeaderColor);
    cleanups.push(() => lenis.off('scroll', updateHeaderColor));
    // initial colour
    const firstSec = one<HTMLElement>('main section[data-layout-theme]');
    if (!welcome && firstSec) setHeaderColor(firstSec.dataset.layoutTheme === 'dark' ? 'white' : 'black');

    /* ---------- Menu ---------- */
    const menu = one('.Menu');
    const menuBg = one('.Menu_background');
    let menuOpen = false;
    const setMenu = (open: boolean) => {
      menuOpen = open;
      document.body.classList.toggle('menu-open', open);
      q('.ButtonMenu').forEach((btn) => {
        btn.setAttribute('aria-expanded', String(open));
        btn.querySelector('.ButtonMenu_open')?.classList.toggle('ButtonMenu_open-hidden', open);
        btn.querySelector('.ButtonMenu_close')?.classList.toggle('ButtonMenu_close-visible', open);
        const label = btn.querySelector('.ButtonMenu_label');
        if (label) {
          gsap.to(label, {
            yPercent: -120, duration: 0.35, ease: 'power2.in',
            onComplete: () => {
              label.textContent = open ? 'Close' : 'Menu';
              gsap.fromTo(label, { yPercent: 120 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' });
            },
          });
        }
      });
      if (!menu) return;
      menu.setAttribute('aria-hidden', String(!open));
      if (open) {
        menu.classList.add('is-open');
        lenis.stop();
        setHeaderColor('white');
        if (header) gsap.to(header, { opacity: 1, duration: 0.3 });
        gsap.fromTo(menuBg, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.inOut' });
        gsap.fromTo('.Navigation_item', { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, delay: 0.25, ease: 'power3.out', clearProps: 'transform' });
        gsap.fromTo('.MenuInformation_text, .MenuCta_item', { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, delay: 0.55, ease: 'power3.out', clearProps: 'transform' });
      } else {
        lenis.start();
        gsap.to(menuBg, { opacity: 0, duration: 0.55, ease: 'power2.inOut', onComplete: () => menu.classList.remove('is-open') });
        gsap.to('.Navigation_item', { opacity: 0, duration: 0.3 });
        const active = q<HTMLElement>('main section[data-layout-theme]').find((s) => {
          const r = s.getBoundingClientRect();
          return r.top <= 70 && r.bottom >= 70;
        });
        if (active && !welcome) setHeaderColor(active.dataset.layoutTheme === 'dark' ? 'white' : 'black');
        if (welcome && window.scrollY < window.innerHeight) {
          gsap.to(header, { opacity: 0, duration: 0.3 });
        }
      }
    };
    q('.ButtonMenu').forEach((btn) => on(btn, 'click', () => setMenu(!menuOpen)));
    on(window, 'keydown', ((e: KeyboardEvent) => { if (e.key === 'Escape' && menuOpen) setMenu(false); }) as EventListener);

    /* ---------- Page transitions ---------- */
    q<HTMLAnchorElement>('a[href^="/"]').forEach((a) => {
      on(a, 'click', (e) => {
        const href = a.getAttribute('href') || '/';
        if (href.startsWith('/#') || href === '#cookies') return;
        e.preventDefault();
        const target = href.endsWith('/') && href.length > 1 ? href.slice(0, -1) : href;
        if (menuOpen) setMenu(false);
        if (target === pathname || (target === '/' && pathname === '/')) {
          lenis.scrollTo(0, { duration: 1.2 });
          return;
        }
        if (loaderBg) {
          gsap.to(loaderBg, {
            opacity: 1, duration: 0.5, ease: 'power2.inOut',
            onComplete: () => { window.scrollTo(0, 0); router.push(target); },
          });
        } else router.push(target);
      });
    });

    /* ---------- Cookies ---------- */
    const banner = one('.CookiesBanner');
    const showBanner = () => banner?.classList.add('CookiesBanner-visible');
    const hideBanner = () => banner?.classList.remove('CookiesBanner-visible');
    let consent: { granted?: boolean; date?: number } | null = null;
    try { consent = JSON.parse(localStorage.getItem('gtm-consent') || 'null'); } catch { consent = null; }
    const consentValid = consent && typeof consent.date === 'number' && Date.now() - consent.date <= 180 * 24 * 3600 * 1000;
    if (banner && !consentValid) {
      banner.classList.remove('CookiesBanner-loading');
      const t = window.setTimeout(showBanner, 1600);
      cleanups.push(() => window.clearTimeout(t));
    }
    q('.CookiesBanner_button').forEach((btn) =>
      on(btn, 'click', () => {
        const granted = btn.classList.contains('CookiesBanner_button-accept');
        try { localStorage.setItem('gtm-consent', JSON.stringify({ granted, date: Date.now() })); } catch { /* ignore */ }
        hideBanner();
      }),
    );
    q<HTMLAnchorElement>('a[href="#cookies"]').forEach((a) =>
      on(a, 'click', (e) => { e.preventDefault(); showBanner(); }),
    );

    /* ---------- Welcome shrink ---------- */
    if (welcome) {
      const img = one('.BlockWelcome_image', welcome);
      const head = one('.BlockWelcome_head', welcome);
      const text = one('.BlockWelcome_text', welcome);
      const tl = gsap.timeline({
        scrollTrigger: { trigger: welcome, start: 'top top', end: '+=200%', scrub: reduced ? false : 0.6 },
      });
      if (img) tl.fromTo(img, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }, { clipPath: 'inset(50% 50% 50% 50%)', opacity: 0, ease: 'power1.inOut' }, 0);
      const imgEl = img?.querySelector('img');
      if (imgEl) tl.fromTo(imgEl, { scale: 1.12 }, { scale: 1, ease: 'none' }, 0);
      if (head) tl.to(head, { opacity: 0, y: -40, ease: 'power1.in', duration: 0.35 }, 0);
      if (text) {
        // Line-by-line blur: lines sharpen in one after another,
        // hold, then blur away top line first, in place.
        if (!text.dataset.split && !text.querySelector('.BlockWelcome_line')) {
          text.dataset.split = '1';
          const words = (text.textContent || '').trim().split(/\s+/);
          text.textContent = '';
          const wrap = document.createElement('span');
          wrap.className = 'BlockWelcome_words';
          const wordEls: HTMLSpanElement[] = [];
          words.forEach((word, i) => {
            const span = document.createElement('span');
            span.className = 'BlockWelcome_word';
            span.textContent = word;
            wrap.appendChild(span);
            wordEls.push(span);
            if (i < words.length - 1) wrap.appendChild(document.createTextNode(' '));
          });
          text.appendChild(wrap);
          // Group words into visual lines by their laid-out position.
          const lines: HTMLSpanElement[][] = [];
          let lastTop: number | null = null;
          wordEls.forEach((el) => {
            const top = el.offsetTop;
            if (lastTop === null || Math.abs(top - lastTop) > 4) {
              lines.push([]);
              lastTop = top;
            }
            lines[lines.length - 1].push(el);
          });
          wrap.textContent = '';
          lines.forEach((lineWords) => {
            const line = document.createElement('span');
            line.className = 'BlockWelcome_line';
            line.textContent = lineWords.map((el) => el.textContent).join(' ');
            wrap.appendChild(line);
          });
        }
        const lineEls = text.querySelectorAll('.BlockWelcome_line');
        gsap.fromTo(lineEls,
          { opacity: 0, y: 24, filter: 'blur(12px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)', ease: 'power1.out', stagger: 0.18,
            scrollTrigger: { trigger: welcome, start: '44% top', end: '64% top', scrub: 0.6 },
          });
        gsap.fromTo(lineEls,
          { opacity: 1, filter: 'blur(0px)' },
          {
            opacity: 0, filter: 'blur(12px)', ease: 'power1.inOut', stagger: 0.18, immediateRender: false,
            scrollTrigger: { trigger: welcome, start: '70% top', end: '79% top', scrub: 0.6 },
          });
      }
    }

    /* ---------- Hero + media parallax ---------- */
    q('.BlockHero').forEach((hero) => {
      const bg = one('.BlockHero_background', hero);
      const title = one('.BlockHero_title', hero);
      if (bg) gsap.fromTo(bg, { scale: 1.15 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
      if (title) gsap.to(title, {
        y: -90, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 35%', scrub: 0.6 },
      });
    });
    q('.BlockMedia').forEach((block) => {
      const media = one('.BlockMedia_media', block);
      const img = media?.querySelector('img');
      if (media) gsap.fromTo(media, { clipPath: 'inset(12% 6% 12% 6%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: block, start: 'top bottom', end: 'top 25%', scrub: 0.6 },
      });
      if (img) gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, {
        yPercent: 8, scale: 1.18, ease: 'none',
        scrollTrigger: { trigger: block, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });
    q('.TextMedia_media img, .EventItem_media img, .DualCards_background img, .BlockMediaCard_media img, .BlockContact_media img').forEach((img) => {
      gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
        yPercent: 6, scale: 1.14, ease: 'none',
        scrollTrigger: { trigger: img.closest('section, article, li, div') || img, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });
    });

    /* ---------- Services beam ---------- */
    q('.BlockServices').forEach((section) => {
      const items = q('.BlockServices_item', section);
      items.forEach((item) => {
        const wrap = one('.BlockServices_item-wrapper', item);
        if (!wrap) return;
        const el = item as HTMLElement;
        const top = () => (section as HTMLElement).offsetTop + el.offsetTop;
        gsap.timeline({
          scrollTrigger: {
            start: () => top() - window.innerHeight * 0.35,
            end: () => top() + window.innerHeight * 1.06,
            scrub: 0.6,
          },
        })
          .fromTo(wrap, { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.31, ease: 'power1.out' })
          .to(wrap, { opacity: 1, duration: 0.38 })
          .to(wrap, { opacity: 0, y: -90, duration: 0.31, ease: 'power1.in' });
      });
      const path = one<SVGPathElement>('.BlockServices_svgPath', section);
      const svg = one<SVGSVGElement>('.BlockServices_svg', section);
      const glow = one('.BlockServices_glow', section);
      const buildPath = () => {
        if (!path || !svg) return;
        const sec = section.getBoundingClientRect();
        const W = section.clientWidth, H = section.clientHeight;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const pts: Array<[number, number]> = [[W / 2, -40]];
        items.forEach((item, i) => {
          const wrap = one('.BlockServices_item-wrapper', item);
          if (!wrap) return;
          const r = wrap.getBoundingClientRect();
          const y = r.top - sec.top + r.height / 2;
          const x = W < 768 ? W / 2 : i % 2 === 0 ? r.left - sec.left - 90 : r.right - sec.left + 90;
          pts.push([x, y]);
        });
        pts.push([W / 2, H + 40]);
        let d = `M ${pts[0][0]} ${pts[0][1]}`;
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i];
          const my = (y0 + y1) / 2;
          d += ` C ${x0} ${my}, ${x1} ${my}, ${x1} ${y1}`;
        }
        path.setAttribute('d', d);
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        gsap.fromTo(path, { strokeDashoffset: len }, {
          strokeDashoffset: 0, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 75%', end: 'bottom 90%', scrub: 0.6 },
        });
        if (glow) {
          const proxy = { p: 0 };
          gsap.to(proxy, {
            p: 1, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top 75%', end: 'bottom 90%', scrub: 0.6 },
            onUpdate: () => {
              const pt = path.getPointAtLength(len * proxy.p);
              glow.style.left = `${pt.x - 40}px`;
              glow.style.top = `${pt.y - 40}px`;
            },
          });
        }
      };
      buildPath();
      on(window, 'resize', buildPath);
    });

    /* ---------- TextSteps ---------- */
    q('.BlockTextSteps_item').forEach((item) => {
      const el = item as HTMLElement;
      const section = el.closest('section') as HTMLElement | null;
      const top = () => (section ? section.offsetTop : 0) + el.offsetTop;
      gsap.timeline({
        scrollTrigger: {
          start: () => top() - window.innerHeight * 0.35,
          end: () => top() + window.innerHeight * 1.37,
          scrub: 0.6,
        },
      })
        .fromTo(item, { opacity: 0, x: '16vw' }, { opacity: 1, x: 0, duration: 0.3, ease: 'power1.out' })
        .to(item, { opacity: 1, duration: 0.4 })
        .to(item, { opacity: 0, x: '-16vw', duration: 0.3, ease: 'power1.in' });
    });

    /* ---------- Accordions + carousel ---------- */
    const activateAccordion = (block: Element, index: number) => {
      const items = q('.AccordionItem', block);
      const medias = q('.AccordionCarousel_media', block);
      items.forEach((item, i) => {
        const btn = one('.AccordionItem_button', item);
        const content = one('.AccordionItem_content', item);
        btn?.setAttribute('aria-expanded', String(i === index));
        content?.setAttribute('aria-hidden', String(i !== index));
      });
      // keep the active item in view inside the sticky list
      const listEl = one<HTMLElement>('.AccordionList', block);
      const ul = one<HTMLElement>('.AccordionList_list', block);
      const activeItem = items[index] as HTMLElement | undefined;
      if (listEl && ul && activeItem && window.matchMedia('(min-width: 768px)').matches) {
        requestAnimationFrame(() => {
          const offset = activeItem.offsetTop - ul.offsetTop;
          const maxShift = Math.max(0, ul.scrollHeight - (listEl.clientHeight - 140));
          const shift = Math.min(offset, maxShift);
          gsap.to(ul, { y: -shift, duration: 0.9, ease: 'power3.inOut', overwrite: 'auto' });
        });
      }
      medias.forEach((media, i) => {
        gsap.to(media, {
          opacity: i === index ? 1 : 0,
          clipPath: i === index ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          duration: reduced ? 0.1 : 0.9, ease: 'power3.inOut', overwrite: 'auto',
          zIndex: i === index ? 2 : 1,
        });
        const img = media.querySelector('img');
        if (img && i === index) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power2.out', overwrite: 'auto' });
      });
    };
    q('.BlockAccordions').forEach((block) => {
      const accordions = one<HTMLElement>('.Accordions', block);
      const items = q('.AccordionItem', block);
      if (!accordions || !items.length) return;
      accordions.style.setProperty('--accordions-length', String(items.length));
      let current = -1;
      const setIndex = (i: number) => { if (i !== current) { current = i; activateAccordion(block, i); } };
      setIndex(0);
      if (desktop) {
        ScrollTrigger.create({
          trigger: accordions, start: 'top top', end: 'bottom bottom',
          onUpdate: (self) => setIndex(Math.min(items.length - 1, Math.floor(self.progress * items.length))),
        });
      }
      items.forEach((item, i) => {
        const btn = one('.AccordionItem_button', item);
        if (!btn) return;
        on(btn, 'click', () => {
          setIndex(i);
          if (desktop) {
            const top = accordions.getBoundingClientRect().top + window.scrollY;
            const range = accordions.clientHeight - window.innerHeight;
            lenis.scrollTo(top + (range * (i + 0.5)) / items.length, { duration: 1.1 });
          }
        });
      });
    });

    /* ---------- FAQ ---------- */
    q('.FaqItem').forEach((item) => {
      const btn = one('.FaqItem_button', item);
      const content = one('.FaqItem_content', item);
      if (!btn || !content) return;
      on(btn, 'click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        const list = item.closest('.FaqList');
        if (list) q('.FaqItem', list).forEach((other) => {
          one('.FaqItem_button', other)?.setAttribute('aria-expanded', 'false');
          one('.FaqItem_content', other)?.setAttribute('aria-hidden', 'true');
        });
        btn.setAttribute('aria-expanded', String(!open));
        content.setAttribute('aria-hidden', String(open));
        window.setTimeout(() => ScrollTrigger.refresh(), 650);
      });
    });

    /* ---------- Generic reveals ---------- */
    const revealSel = [
      '.TextCenter_text', '.TextCenter_button', '.BlockMediaCard_text', '.BlockMediaCard_button',
      '.BlockTextList_item', '.TextMedia_wrapper > *', '.EventItem_content > *',
      '.BlockTextTrail_text', '.BlockTextTrail_button', '.FooterTop_title', '.FooterTop_button',
      '.AccordionList_title', '.AccordionList_description', '.BlockContact_title',
      '.BlockFaq_title', '.DualCards_title',
    ].join(',');
    q(revealSel).forEach((el) => {
      gsap.from(el, {
        y: 50, opacity: 0, duration: reduced ? 0.1 : 1.05, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
    q('.AccordionItem_border div, .FaqItem_border div').forEach((el) => {
      gsap.from(el, {
        scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power3.inOut',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      });
    });
    q('.BlockMediaCard_media, .EventItem_media').forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(8% 8% 8% 8%)', duration: 1.3, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });

    /* ---------- Footer canvases ---------- */
    const drawDapple = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, base: boolean) => {
      if (base) {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#c47a12'); g.addColorStop(0.45, '#e79a1e'); g.addColorStop(1, '#b96a00');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      ctx.save();
      ctx.globalCompositeOperation = base ? 'source-over' : 'source-atop';
      for (let i = 0; i < 70; i++) {
        const seed = i * 137.5;
        const x = ((seed * 7.13) % w) + Math.sin(t / 2600 + i) * 26;
        const y = ((seed * 3.71) % h) + Math.cos(t / 3200 + i * 1.7) * 16;
        const rx = 90 + ((seed * 11) % 240);
        const ry = rx * 0.34;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, rx);
        const light = i % 3 !== 0;
        grad.addColorStop(0, light ? 'rgba(255,220,150,0.34)' : 'rgba(146,79,0,0.26)');
        grad.addColorStop(1, 'rgba(255,214,130,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, -0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    let raf = 0;
    const canvases = q<HTMLCanvasElement>('.FooterTop_canvas');
    const paint = (t: number) => {
      canvases.forEach((canvas) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(2, Math.round(rect.width * dpr));
        const h = Math.max(2, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, w, h);
        drawDapple(ctx, w, h, t, true);
      });
      raf = requestAnimationFrame(paint);
    };
    if (canvases.length && !reduced) raf = requestAnimationFrame(paint);
    else if (canvases.length) paint(0);
    cleanups.push(() => cancelAnimationFrame(raf));

    // Only the base of the second line of the footer wordmark ripples.
    const wordmarkUrl = '/footer-wordmark.png';
    const footerCanvas = one<HTMLCanvasElement>('canvas.FooterBottom_canvas');
    if (footerCanvas) {
      let disposed = false;
      const fallback = () => {
        const img = document.createElement('img');
        img.src = wordmarkUrl;
        img.alt = 'Complete Health Care And Rehabitation Centre';
        img.className = 'FooterBottom_canvas';
        img.style.objectFit = 'contain';
        footerCanvas.replaceWith(img);
      };
      import('three').then(async (THREE) => {
        if (disposed) return;
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ canvas: footerCanvas, alpha: true, antialias: true });
        } catch { fallback(); return; }
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        let texture: InstanceType<typeof THREE.Texture>;
        try {
          texture = await new THREE.TextureLoader().loadAsync(wordmarkUrl);
        } catch {
          renderer.dispose();
          if (!disposed) fallback();
          return;
        }
        if (disposed) {
          texture.dispose();
          renderer.dispose();
          return;
        }
        const image = texture.image as HTMLImageElement;
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 4;
        const material = new THREE.ShaderMaterial({
          transparent: true,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            uTexture: { value: texture },
            uTime: { value: 0 },
            uStrength: { value: reduced ? 0 : 1 },
            uSpeed: { value: 0.8 },
            uDistortionHeight: { value: 0.26 },
            uFrequency: { value: 1.0 },
            uDisplaceX: { value: 0.014 },
            uDisplaceY: { value: 0.028 },
            uAspect: { value: 1 },
            uImageAspect: { value: image.naturalWidth / image.naturalHeight },
          },
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = vec4(position.xy, 0.0, 1.0);
            }`,
          fragmentShader: `
            precision highp float;
            varying vec2 vUv;
            uniform sampler2D uTexture;
            uniform float uTime;
            uniform float uStrength;
            uniform float uSpeed;
            uniform float uDistortionHeight;
            uniform float uFrequency;
            uniform float uDisplaceX;
            uniform float uDisplaceY;
            uniform float uAspect;
            uniform float uImageAspect;

            float hash(vec2 p) {
              return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
            }
            float noise(vec2 p) {
              vec2 i = floor(p);
              vec2 f = fract(p);
              vec2 u = f * f * (3.0 - 2.0 * f);
              return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                         mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
            }

            void main() {
              // Match object-fit: contain. The PNG already has transparent margins.
              float h = min(1.0, uAspect / uImageAspect);
              vec2 size = vec2(h * uImageAspect / uAspect, h);
              vec2 sampleUv = (vUv - 0.5) / size + 0.5;

              // The bottom line sits 48 px above the edge and is 148 px tall
              // in the 2217 x 498 PNG. Measure the mask in line heights.
              float y = (sampleUv.y * 498.0 - 48.0) / 148.0;
              // The displacement below can pull down at most two amplitudes.
              if (sampleUv.y < 48.0 / 498.0 - 2.0 * uDisplaceY * uStrength) {
                gl_FragColor = vec4(0.0);
                return;
              }
              if (y < uDistortionHeight && uStrength > 0.0) {
                float mask = 1.0 - smoothstep(0.0, uDistortionHeight, y);
                float t = uTime * uSpeed;

                // Long, thin ripples slide past one another along the base.
                vec2 p = vec2(sampleUv.x * 24.0, y * 8.0) * uFrequency;
                float drift = noise(p * 0.55 + vec2(t * 0.48, -t * 0.32));
                p.y += drift * 0.65;
                float flow = noise(p + vec2(-t * 0.72, t * 0.58));
                float ripple = noise(p * 1.55 + vec2(t * 0.65, -t * 0.4));
                float sweep = sin(p.y * 2.4 + drift * 4.0 + t * 1.6);
                float dx = 0.52 * sweep + 0.8 * (flow - 0.5) + 0.28 * (ripple - 0.5);

                // Sampling higher draws the strokes down. Fold the texture
                // near the waterline to form thin pools and separate drops.
                float dy = 0.85 + 1.25 * (flow - 0.5) + 1.0 * (ripple - 0.5);
                sampleUv += mask * uStrength * vec2(dx * uDisplaceX, dy * uDisplaceY);
              }

              if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
                gl_FragColor = vec4(0.0);
                return;
              }
              // Use the PNG as a coverage mask to keep even the edges white.
              gl_FragColor = vec4(1.0, 1.0, 1.0, texture2D(uTexture, sampleUv).a);
            }`,
        });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
        scene.add(mesh);

        const resize = () => {
          const rect = footerCanvas.getBoundingClientRect();
          const w = Math.max(2, Math.round(rect.width));
          const h = Math.max(2, Math.round(rect.height));
          renderer.setSize(w, h, false);
          material.uniforms.uAspect.value = w / h;
          if (reduced) renderer.render(scene, camera);
        };
        resize();
        const ro = new ResizeObserver(resize);
        if (footerCanvas.parentElement) ro.observe(footerCanvas.parentElement);

        let visible = false;
        const io = new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          if (visible && !reduced) {
            renderer.setAnimationLoop((time) => {
              material.uniforms.uTime.value = time * 0.001;
              renderer.render(scene, camera);
            });
          } else {
            renderer.setAnimationLoop(null);
            if (reduced) renderer.render(scene, camera);
          }
        }, { rootMargin: '120px' });
        io.observe(footerCanvas);
        if (reduced) renderer.render(scene, camera);

        cleanups.push(() => {
          disposed = true;
          io.disconnect();
          ro.disconnect();
          renderer.setAnimationLoop(null);
          mesh.geometry.dispose();
          material.dispose();
          texture.dispose();
          renderer.dispose();
        });
      }).catch(() => { if (!disposed) fallback(); });
      cleanups.push(() => { disposed = true; });
    }

    /* ---------- Contact form ---------- */
    q<HTMLFormElement>('.ContactForm form').forEach((form) => {
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[aria-required="true"]').forEach((field) => { field.required = true; });
      on(form, 'submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        let out = one('.wpcf7-response-output', form);
        if (!out) {
          out = document.createElement('div');
          out.className = 'wpcf7-response-output';
          form.appendChild(out);
        }
        out.textContent = 'Thank you for your message. It has been sent.';
        form.reset();
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    cleanups.push(() => window.clearTimeout(refresh));

    return () => {
      cleanups.forEach((fn) => fn());
      gsap.ticker.remove(tick);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      lenis.destroy();
      document.body.classList.remove('menu-open');
    };
  }, [pathname, router]);

  return null;
}

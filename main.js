/* ═══════════════════════════════════════════════════════════════
   DR. ARUN KUMAR — Shared UI Interactions
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  document.body.classList.add('js-enabled');

  /* ── NAV: Replace brand with institute logo on all pages ───── */
  const brandEl = document.querySelector('.brand');
  if (brandEl) {
    const logoSpan = brandEl.querySelector('.logo');
    if (logoSpan) {
      const img = logoSpan.querySelector('img');
      if (img) img.alt = 'Advanced Institute of Hormonal and Sexual Health logo';
    }
    const textSpan = brandEl.querySelector('span:not(.logo)');
    if (textSpan) {
      textSpan.className = 'brand-text';
      textSpan.innerHTML = '<strong class="brand-name-top">Advanced Institute of</strong><small class="brand-name-sub">Hormonal &amp; Sexual Health</small>';
    }
  }

  /* ── NAV: Inject hamburger ─────────────────────────────────── */
  const navWrap = document.querySelector('.nav-wrap');
  const mainNav = document.querySelector('.main-nav');

  if (navWrap && mainNav) {
    // A CSS pseudo-element cannot be clicked or focused. Use a real link.
    if (!mainNav.querySelector('.mobile-contact-link')) {
      const mobileContact = document.createElement('a');
      mobileContact.className = 'mobile-contact-link';
      mobileContact.href = 'https://wa.me/919927005959';
      mobileContact.target = '_blank';
      mobileContact.rel = 'noopener noreferrer';
      mobileContact.textContent = 'WhatsApp +91 99270 05959';
      mainNav.appendChild(mobileContact);
    }

    const toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.setAttribute('aria-label', 'Open navigation menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'main-nav');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    mainNav.id = 'main-nav';

    /* Insert toggle between brand and nav */
    navWrap.appendChild(toggle);

    function openNav() {
      document.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
    }
    function closeNav() {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
    }
    function toggleNav() {
      document.body.classList.contains('nav-open') ? closeNav() : openNav();
    }

    toggle.addEventListener('click', toggleNav);

    /* Close on nav link tap */
    mainNav.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', closeNav)
    );

    /* Close on outside click */
    document.addEventListener('click', function (e) {
      if (!navWrap.contains(e.target)) closeNav();
    });

    /* Close on Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ── MOBILE: persistent, accessible clinic contact links ──── */
  if (!document.querySelector('.clinic-contact-bar')) {
    const contactBar = document.createElement('nav');
    contactBar.className = 'clinic-contact-bar';
    contactBar.setAttribute('aria-label', 'Contact the Agra clinic');
    const links = [
      ['Call', 'tel:+919927005959', 'Call Dr. Arun Kumar\'s Agra clinic on 9927005959'],
      ['WhatsApp', 'https://wa.me/919927005959', 'Request an appointment on WhatsApp'],
      ['Directions', 'https://maps.app.goo.gl/KXKvnoKUAVTJcy5v9?g_st=ac', 'Open directions to the Agra clinic in Google Maps']
    ];
    links.forEach(function (item) {
      const link = document.createElement('a');
      link.textContent = item[0];
      link.href = item[1];
      link.setAttribute('aria-label', item[2]);
      if (item[1].startsWith('https:')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      contactBar.appendChild(link);
    });
    document.body.appendChild(contactBar);
    document.body.classList.add('has-clinic-contact-bar');
  }

  /* ── NAV: Scroll-aware shrink + shadow ─────────────────────── */
  const topbar = document.querySelector('.topbar');
  if (topbar) {
    function handleScroll() {
      topbar.classList.toggle('scrolled', window.scrollY > 30);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ── SCROLL ANIMATIONS ─────────────────────────────────────── */
  const ANIM_SELECTOR = [
    '.service',
    '.blog-card',
    '.feature',
    '.panel',
    '.stat',
    '.trust',
    '.media-card',
    '.keyword-box',
    '.article h2',
  ].join(',');

  if ('IntersectionObserver' in window) {
    const animObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            animObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll(ANIM_SELECTOR).forEach(function (el) {
      /* Skip elements already visible at page load (above fold) */
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        el.classList.add('anim-fade', 'in-view');
      } else {
        el.classList.add('anim-fade');
        animObs.observe(el);
      }
    });
  } else {
    /* Fallback: show everything immediately */
    document.querySelectorAll(ANIM_SELECTOR).forEach(function (el) {
      el.classList.add('anim-fade', 'in-view');
    });
  }

  /* ── COUNTER ANIMATION ─────────────────────────────────────── */
  function animateCount(el) {
    const raw = el.getAttribute('data-count') || el.textContent;
    const hasPlus = raw.includes('+');
    const hasComma = raw.includes(',');
    const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
    if (!num || isNaN(num)) return;

    const duration = 1600;
    const startTime = performance.now();

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function step(now) {
      const elapsed = Math.min(now - startTime, duration);
      const progress = easeOutCubic(elapsed / duration);
      const current = Math.round(progress * num);
      el.textContent = (hasComma ? current.toLocaleString() : current) + (hasPlus ? '+' : '');
      if (elapsed < duration) requestAnimationFrame(step);
    }

    /* Store original suffix after digit */
    el.setAttribute('data-count', raw);
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const counterObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    /* Target stat strong elements that contain numbers */
    document.querySelectorAll('.stat strong').forEach(function (el) {
      if (/\d/.test(el.textContent)) counterObs.observe(el);
    });
  }

  /* ── SMOOTH SCROLL for # anchors ──────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── HERO: Staggered text reveal on load ───────────────────── */
  const heroContent = document.querySelector('.hero-grid > div, .hero-grid > :first-child');
  if (heroContent) {
    const heroEls = heroContent.querySelectorAll('.eyebrow, h1, .lead, .actions, .trust-row');
    heroEls.forEach(function (el, i) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.transitionDelay = (i * 0.1) + 's';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      });
    });
  }

  /* ── TICKER: Pause on hover ────────────────────────────────── */
  document.querySelectorAll('.ticker-track').forEach(function (track) {
    track.addEventListener('mouseenter', function () {
      track.style.animationPlayState = 'paused';
    });
    track.addEventListener('mouseleave', function () {
      track.style.animationPlayState = 'running';
    });
  });

  /* ── TOUCH: add cursor-pointer to cards ────────────────────── */
  document.querySelectorAll('.service, .blog-card, .trust, .stat').forEach(function (el) {
    el.style.cursor = 'default';
  });

})();

/* Google Ads: clinic phone and WhatsApp clicks, without patient form data. */
(function () {
  'use strict';

  var TAG_ID = 'AW-622603961';
  var PHONE_EVENT = 'AW-622603961/YCQlCJCAqcsdELnd8KgC';
  var CONTACT_EVENT = 'AW-622603961/WpCCCMrn0IsdELnd8KgC';
  var host = window.location.hostname.toLowerCase();
  if (host !== 'drarunkumar.in' && host !== 'www.drarunkumar.in') return;
  if (window.__drArunContactTrackingInstalled) return;
  window.__drArunContactTrackingInstalled = true;

  // Keep ad attribution identifiers, but do not send condition-specific paths,
  // form values, questionnaire answers, hashes or arbitrary query strings.
  var page = new URL(window.location.href);
  var measurementPage = new URL(page.origin + '/');
  ['gclid', 'gbraid', 'wbraid'].forEach(function (key) {
    var value = page.searchParams.get(key);
    if (value) measurementPage.searchParams.set(key, value);
  });
  var measurementReferrer = '';
  if (document.referrer) {
    try {
      var referrer = new URL(document.referrer);
      measurementReferrer = referrer.origin;
    } catch (_) {}
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
  }
  // Disable remarketing before initializing the Google tag.
  window.gtag('set', 'allow_ad_personalization_signals', false);
  window.gtag('js', new Date());
  window.gtag('config', TAG_ID, {
    send_page_view: false,
    allow_ad_personalization_signals: false,
    page_location: measurementPage.href,
    page_referrer: measurementReferrer,
    page_title: 'Dr Arun Kumar | Clinic contact'
  });

  if (!document.querySelector('script[src^="https://www.googletagmanager.com/gtag/js"]')) {
    var loader = document.createElement('script');
    loader.async = true;
    loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG_ID;
    document.head.appendChild(loader);
  }

  // Called on a contact click or after the assessment/request validation succeeds.
  // Takes no form fields, questionnaire answers, or WhatsApp message text.
  // This is a contact attempt, NOT a delivered message or confirmed appointment.
  function recordContactInteraction(method) {
    // Directions remain a local data-layer event only.
    window.dataLayer.push({ event: 'arun_clinic_contact', contact_method: method });
  }

  function sendContact(method, label) {
    try {
      recordContactInteraction(method);
      window.gtag('event', 'conversion', {
        send_to: label,
        value: 0,
        currency: 'INR',
        allow_ad_personalization_signals: false,
        page_location: measurementPage.href,
        page_referrer: measurementReferrer,
        page_title: 'Dr Arun Kumar | Clinic contact'
      });
    } catch (_) {
      // A blocked or failed measurement tag must never prevent contacting the clinic.
    }
  }

  window.trackArunWhatsAppContact = function () {
    sendContact('whatsapp', CONTACT_EVENT);
  };

  document.addEventListener('click', function (event) {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    var link = event.target.closest('a[href]');
    if (!link) return;
    var destination;
    try {
      destination = new URL(link.href, window.location.href);
    } catch (_) {
      return;
    }
    if (destination.protocol === 'https:' &&
        destination.hostname === 'wa.me' &&
        destination.pathname === '/919927005959') {
      window.trackArunWhatsAppContact();
    } else if (destination.protocol === 'tel:' &&
               destination.pathname.replace(/[\s()-]/g, '') === '+919927005959') {
      sendContact('phone', PHONE_EVENT);
    } else if (destination.protocol === 'https:' &&
               destination.hostname === 'maps.app.goo.gl' &&
               destination.pathname === '/KXKvnoKUAVTJcy5v9') {
      recordContactInteraction('directions');
    }
    // Preserve the original link navigation and new-tab behavior.
  }, true);
})();

;(()=>{
if(!document.querySelector('.aih-language')){
 const wrap=document.querySelector('.nav-wrap');if(!wrap)return;
 const style=document.createElement('style');style.textContent="body .aih-language{position:relative;flex:none;order:20;margin:0;padding:0;border:0;background:transparent;box-shadow:none;width:40px;z-index:310}\nbody .aih-language summary{width:40px;height:40px;box-sizing:border-box;display:grid;place-items:center;list-style:none;padding:0;margin:0;border:1px solid #213f561c;border-radius:50%;cursor:pointer;color:#234256;background:#ffffff75}\nbody .aih-language summary::-webkit-details-marker,body .aih-language summary::after,body .aih-language summary::before{display:none}\nbody .aih-language summary svg{width:21px;height:21px;display:block}\nbody .aih-language summary:hover,body .aih-language[open] summary{background:#f6dfe6;color:#863752}\nbody .aih-language>div{position:absolute;inset-inline-end:0;top:calc(100% + 9px);width:min(254px,78vw);max-height:65vh;overflow:auto;box-sizing:border-box;border:1px solid #213f561c;border-radius:18px;padding:8px;box-shadow:0 12px 38px #17374b24;background:#fffdfb;display:grid;grid-template-columns:1fr 1fr;gap:3px}\nbody .aih-language:not([open])>div{display:none}\nbody .aih-language div a{font:500 16px/1.6 system-ui,sans-serif;text-decoration:none;text-align:center;color:#213f56;padding:9px 3px;border-radius:11px;margin:0;display:block;background:transparent}\nbody .aih-language div a:is(:hover,:focus-visible,[aria-current]){background:#f9e6eb;color:#82324e}\nbody .aih-language :focus-visible{outline:2px solid #8e405b;outline-offset:1px}\nbody .aih-intro{display:flex;align-items:center;justify-content:space-between;gap:16px}\nbody .aih-intro>a{min-width:0}body .aih-intro>a svg{display:block;width:100%;max-width:276px}\nbody .topbar:has(.aih-language[open]){overflow:visible}\n@media(max-width:760px){body .topbar .nav-wrap .brand{min-width:0;max-width:calc(100% - 106px)}body .nav-wrap .nav-toggle{margin-inline-start:auto}body .nav-wrap .aih-language{margin-inline-start:0}}";document.head.append(style);
 wrap.insertAdjacentHTML('beforeend',document.documentElement.lang.startsWith('hi')?"<details class=\"aih-language\"><summary title=\"भाषा · हिन्दी\" aria-label=\"भाषा · हिन्दी\"><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.2\" ry=\"9.5\"/><path d=\"M2.5 12h19M4.5 6.5Q12 10 19.5 6.5M4.5 17.5Q12 14 19.5 17.5\"/></svg></summary><div><a lang=\"en\" dir=\"auto\" href=\"online-consultation.html\">English</a><a lang=\"hi\" dir=\"auto\" href=\"online-consultation-hindi.html\">हिन्दी</a><a lang=\"es\" dir=\"auto\" href=\"consult-es.html\">Español</a><a lang=\"fr\" dir=\"auto\" href=\"consult-fr.html\">Français</a><a lang=\"ar\" dir=\"auto\" href=\"consult-ar.html\">العربية</a><a lang=\"ur\" dir=\"auto\" href=\"consult-ur.html\">اردو</a><a lang=\"te\" dir=\"auto\" href=\"consult-te.html\">తెలుగు</a><a lang=\"ta\" dir=\"auto\" href=\"consult-ta.html\">தமிழ்</a><a lang=\"pa\" dir=\"auto\" href=\"consult-pa.html\">ਪੰਜਾਬੀ</a></div></details>":"<details class=\"aih-language\"><summary title=\"Languages · English\" aria-label=\"Languages · English\"><svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.65\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.2\" ry=\"9.5\"/><path d=\"M2.5 12h19M4.5 6.5Q12 10 19.5 6.5M4.5 17.5Q12 14 19.5 17.5\"/></svg></summary><div><a lang=\"en\" dir=\"auto\" href=\"online-consultation.html\">English</a><a lang=\"hi\" dir=\"auto\" href=\"online-consultation-hindi.html\">हिन्दी</a><a lang=\"es\" dir=\"auto\" href=\"consult-es.html\">Español</a><a lang=\"fr\" dir=\"auto\" href=\"consult-fr.html\">Français</a><a lang=\"ar\" dir=\"auto\" href=\"consult-ar.html\">العربية</a><a lang=\"ur\" dir=\"auto\" href=\"consult-ur.html\">اردو</a><a lang=\"te\" dir=\"auto\" href=\"consult-te.html\">తెలుగు</a><a lang=\"ta\" dir=\"auto\" href=\"consult-ta.html\">தமிழ்</a><a lang=\"pa\" dir=\"auto\" href=\"consult-pa.html\">ਪੰਜਾਬੀ</a></div></details>");
}
const menu=document.querySelector('details.aih-language');
if(!menu)return;
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
menu.addEventListener('toggle',()=>{if(menu.open)document.querySelector('.nav-toggle[aria-expanded="true"]')?.click()});
})();

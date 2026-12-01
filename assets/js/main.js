/* KLYRO main.js — progressive enhancement. Content is visible without JS/GSAP. */
(function () {
  'use strict';
  var d = document, R = d.documentElement;
  var rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* header height -> scroll offset */
  var hd = $('header');
  function setHH() { if (hd) R.style.setProperty('--hh', hd.offsetHeight + 'px'); }
  requestAnimationFrame(setHH); addEventListener('resize', setHH, { passive: true });

  /* mobile nav */
  var burger = $('#burger'), menu = $('#menu');
  function closeMenu(focus) {
    if (!menu) return;
    menu.classList.remove('o'); burger.setAttribute('aria-expanded', 'false');
    if (focus) burger.focus();
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var o = menu.classList.toggle('o'); burger.setAttribute('aria-expanded', String(o));
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    d.addEventListener('click', function (e) { if (!e.target.closest('nav')) closeMenu(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('o')) closeMenu(true); });
    matchMedia('(min-width:1080px)').addEventListener('change', function (e) { if (e.matches) closeMenu(); });
  }

  /* FAQ accordion (pure CSS height, no measurement) */
  $$('.q').forEach(function (q) {
    var b = $('button', q);
    b.addEventListener('click', function () {
      var open = q.classList.contains('on');
      $$('.q').forEach(function (z) { z.classList.remove('on'); $('button', z).setAttribute('aria-expanded', 'false'); });
      if (!open) { q.classList.add('on'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* age gate: self-declaration only (not verification). Esc intentionally does not dismiss. */
  var gate = $('#gate'), bg = $$('.warn,.mq,header,main,footer');
  function setInert(on) { bg.forEach(function (e) { if (on) e.setAttribute('inert', ''); else e.removeAttribute('inert'); }); }
  function openGate() {
    gate.hidden = false; d.body.classList.add('lock'); setInert(true);
    var y = $('#yes'); if (y) y.focus();
  }
  function closeGate() { gate.hidden = true; d.body.classList.remove('lock'); setInert(false); }
  if (gate) {
    var ok = false; try { ok = sessionStorage.getItem('k21') === '1'; } catch (e) {}
    if (!ok) openGate();
    $('#yes').addEventListener('click', function () { try { sessionStorage.setItem('k21', '1'); } catch (e) {} closeGate(); });
    $('#no').addEventListener('click', function () {
      $('.b', gate).innerHTML = '<h2 id="gt" tabindex="-1">Access restricted</h2><p>This website is for adults aged 21 and over only.</p>';
      $('#gt').focus();
    });
    gate.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('button,[tabindex="-1"]', gate).filter(function (x) { return !x.disabled; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* scroll progress (single rAF-throttled passive listener) */
  var bar = $('#bar'), tick = false;
  function prog() {
    tick = false;
    var h = R.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(prog); } }, { passive: true });
  prog();

  if (rm) { $$('[data-n]').forEach(function (n) { n.textContent = n.dataset.n; }); return; }

  /* reveals (IntersectionObserver; content visible if this never runs) */
  try {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
      $$('.rv').forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * 0.08 + 's'); io.observe(el); });
      R.classList.add('anim');
    }
  } catch (e) { R.classList.remove('anim'); }

  /* particle network — paused when tab hidden, DPR-capped, no div-by-zero */
  var cv = $('#bg');
  if (cv && cv.getContext) {
    var x = cv.getContext('2d'), W = 0, H = 0, P = [], raf = 0, mx = -999, my = -999, rt;
    var size = function () {
      var dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(16, Math.min(W < 700 ? 16 : 60, Math.round(W * H / 26000)));
      while (P.length < n) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 });
      P.length = n;
    };
    var draw = function () {
      raf = 0; x.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        var dx = p.x - mx, dy = p.y - my, dd = Math.hypot(dx, dy);
        if (dd > 0 && dd < 130) { p.x += dx / dd * 1.2; p.y += dy / dd * 1.2; }
        x.fillStyle = 'rgba(61,255,176,.6)'; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], e = Math.hypot(p.x - q.x, p.y - q.y);
          if (e < 115) { x.strokeStyle = 'rgba(61,255,176,' + (.15 * (1 - e / 115)) + ')'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    var start = function () { if (!raf && !d.hidden) raf = requestAnimationFrame(draw); };
    var stop = function () { if (raf) cancelAnimationFrame(raf); raf = 0; };
    size(); if (!(navigator.connection && navigator.connection.saveData) && (navigator.hardwareConcurrency || 4) > 2) { if (d.readyState === 'complete') setTimeout(start, 300); else addEventListener('load', function () { setTimeout(start, 300); }); }
    d.addEventListener('visibilitychange', function () { d.hidden ? stop() : start(); });
    addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 150); }, { passive: true });
    if (fine) addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  }

  /* hero stage: sparkles, glare, tilt */
  var fr = $('.frame'), sp = $('#sp');
  if (fr && fine) {
    fr.addEventListener('pointermove', function (e) {
      var r = fr.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      fr.style.setProperty('--px', px * 100 + '%'); fr.style.setProperty('--py', py * 100 + '%');
      fr.style.transform = 'rotateY(' + (px - .5) * 10 + 'deg) rotateX(' + -(py - .5) * 10 + 'deg)';
    });
    fr.addEventListener('pointerleave', function () { fr.style.transform = ''; });
  }
  if (sp && sp.getContext) {
    var sx = sp.getContext('2d'), SW = 0, SH = 0, S = [], sraf = 0, onscreen = true, t0 = performance.now();
    var sres = function () {
      var dpr = Math.min(devicePixelRatio || 1, 2), r = sp.getBoundingClientRect();
      SW = r.width; SH = r.height; if (!SW || !SH) return;
      sp.width = SW * dpr; sp.height = SH * dpr; sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = SW < 500 ? 16 : 34; S.length = 0;
      for (var i = 0; i < n; i++) S.push({ x: Math.random(), y: Math.random(), s: Math.random() * 3 + 1.2, p: Math.random() * 6.28, v: .6 + Math.random() * 1.4, k: i % 3 });
    };
    var sdraw = function (t) {
      sraf = 0; if (!SW) { sres(); }
      sx.clearRect(0, 0, SW, SH); var el = (t - t0) / 1000;
      for (var i = 0; i < S.length; i++) {
        var q = S[i], a = .5 + .5 * Math.sin(el * q.v + q.p), X = q.x * SW, Y = q.y * SH;
        if (q.k === 0) { Y = ((q.y - el * .018 * q.v) % 1 + 1) % 1 * SH; sx.fillStyle = 'rgba(120,255,200,' + a * .7 + ')'; sx.beginPath(); sx.arc(X, Y, q.s * .6, 0, 6.283); sx.fill(); }
        else { var L = q.s * (2 + a * 3); sx.strokeStyle = 'rgba(255,255,255,' + a * .95 + ')'; sx.lineWidth = 1.2; sx.shadowColor = '#3dffb0'; sx.shadowBlur = 8;
          sx.beginPath(); sx.moveTo(X - L, Y); sx.lineTo(X + L, Y); sx.moveTo(X, Y - L); sx.lineTo(X, Y + L); sx.stroke(); sx.shadowBlur = 0; }
      }
      if (onscreen && !d.hidden) sraf = requestAnimationFrame(sdraw);
    };
    var sgo = function () { if (!sraf && onscreen && !d.hidden) sraf = requestAnimationFrame(sdraw); };
    sres(); sgo();
    if ('ResizeObserver' in window) new ResizeObserver(function () { sres(); }).observe(sp);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; if (onscreen) sgo(); }).observe(sp);
    d.addEventListener('visibilitychange', sgo);
  }

  /* fine-pointer extras only (never on touch) */
  if (fine) {
    var glow = $('#glow'), cur = d.createElement('div'), gf = 0;
    cur.id = 'cur'; cur.setAttribute('aria-hidden', 'true'); d.body.appendChild(cur);
    addEventListener('pointermove', function (e) {
      if (gf) return; gf = requestAnimationFrame(function () {
        gf = 0; cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
        if (glow) { glow.style.opacity = 1; glow.style.transform = 'translate(' + (e.clientX - 210) + 'px,' + (e.clientY - 210) + 'px)'; }
      });
    }, { passive: true });
    $$('a,button,.card').forEach(function (e) {
      e.addEventListener('pointerenter', function () { cur.classList.add('h'); });
      e.addEventListener('pointerleave', function () { cur.classList.remove('h'); });
    });
    $$('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .18 + 'px,' + (e.clientY - r.top - r.height / 2) * .25 + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ============ hover + motion interactions ============ */

  /* card lift + glow on hover, SVG tilt, smoke badge */
  $$('.card').forEach(function (c, i) {
    var svg = c.querySelector('svg');
    c.style.setProperty('--ci', i);
    c.addEventListener('pointerenter', function () {
      c.style.transform = 'translateY(-10px) scale(1.02)';
      c.style.boxShadow = '0 32px 60px rgba(0,0,0,.7), 0 0 50px rgba(61,255,176,.3)';
      if (svg) {
        svg.style.transform = 'translateY(-12px) scale(1.15)';
        if (svg.querySelector('path')) svg.querySelector('path').style.transition = 'transform .3s ease';
        if (svg.querySelector('circle')) svg.querySelector('circle').style.transition = 'transform .3s ease';
      }
    });
    c.addEventListener('pointerleave', function () {
      c.style.transform = '';
      c.style.boxShadow = '';
      if (svg) {
        svg.style.transform = '';
        if (svg.querySelector('path')) svg.querySelector('path').style.transition = '';
        if (svg.querySelector('circle')) svg.querySelector('circle').style.transition = '';
      }
    });
  });

  /* specs lift + smoke glow on hover */
  $$('.spec div').forEach(function (c, i) {
    c.style.setProperty('--ci', i);
    c.addEventListener('pointerenter', function () {
      c.style.transform = 'translateY(-8px) scale(1.03)';
      c.style.boxShadow = '0 24px 40px rgba(0,0,0,.6), 0 0 40px rgba(61,255,176,.25)';
    });
    c.addEventListener('pointerleave', function () {
      c.style.transform = '';
      c.style.boxShadow = '';
    });
  });

  /* stats tiles lift + glow */
  $$('.stats div').forEach(function (c) {
    c.addEventListener('pointerenter', function () {
      c.style.transform = 'translateY(-6px) scale(1.05)';
      c.style.boxShadow = '0 20px 36px rgba(0,0,0,.6), 0 0 42px rgba(61,255,176,.3)';
    });
    c.addEventListener('pointerleave', function () {
      c.style.transform = '';
      c.style.boxShadow = '';
    });
  });

  /* label tilt + glow on hover */
  $$('.labels figure').forEach(function (c) {
    c.addEventListener('pointerenter', function () {
      c.style.transform = 'scale(1.02)';
      c.style.boxShadow = '0 30px 60px rgba(0,0,0,.9), 0 0 40px rgba(61,255,176,.25)';
    });
    c.addEventListener('pointerleave', function () {
      c.style.transform = '';
      c.style.boxShadow = '';
    });
  });

  /* product image zoom on hover, caption slide */
  $$('.img img').forEach(function (img) {
    img.style.setProperty('--di', 0);
    img.addEventListener('pointerenter', function () {
      img.style.transform = 'scale(1.12)';
      img.style.transition = 'transform .85s cubic-bezier(.2,.8,.2,1)';
    });
    img.addEventListener('pointerleave', function () {
      img.style.transform = '';
      img.style.transition = '';
    });
    img.addEventListener('pointermove', function (e) {
      var r = img.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width - .5) * 20;
      var y = ((e.clientY - r.top) / r.height - .5) * 20;
      img.style.transform = 'scale(1.12) translate(' + x + 'px,' + y + 'px)';
    });
  });

  /* faq border-glow on hover */
  $$('.q').forEach(function (q) {
    q.addEventListener('pointerenter', function () {
      q.style.borderColor = 'rgba(61,255,176,.5)';
      var b = $('button', q);
      if (b) b.style.color = 'var(--g)';
    });
    q.addEventListener('pointerleave', function () {
      if (!q.classList.contains('on')) {
        q.style.borderColor = '';
        var b = $('button', q);
        if (b) b.style.color = '';
      }
    });
  });

  /* nav underline glow on hover */
  $$('nav ul a').forEach(function (a) {
    a.addEventListener('pointerenter', function () {
      this.style.transform = 'translateY(-2px)';
    });
    a.addEventListener('pointerleave', function () {
      this.style.transform = '';
    });
  });

  /* marquee pause on hover */
  $$('.mq div,.mq2 div').forEach(function (m) {
    m.addEventListener('pointerenter', function () { m.style.animationPlayState = 'paused'; });
    m.addEventListener('pointerleave', function () { m.style.animationPlayState = ''; });
  });

  /* lists lift + glow + badge expand */
  $$('.lists li').forEach(function (li) {
    li.addEventListener('pointerenter', function () {
      this.style.paddingLeft = '32px';
      this.style.color = '#fff';
      var before = this.querySelector('::before');
      if (before) { before.style.width = '13px'; before.style.height = '13px'; before.style.top = '16px'; before.style.left = '-2px'; }
    });
    li.addEventListener('pointerleave', function () {
      this.style.paddingLeft = '26px';
      this.style.color = '';
      var before = this.querySelector('::before');
      if (before) { before.style.width = '9px'; before.style.height = '9px'; before.style.top = '18px'; before.style.left = '0px'; }
    });
  });

  /* CTA box lift + glow */
  var ctaBox = $('.cta .box');
  if (ctaBox) {
    ctaBox.addEventListener('pointerenter', function () {
      this.style.boxShadow = '0 0 90px rgba(61,255,176,.22)';
      this.style.transform = 'translateY(-6px)';
    });
    ctaBox.addEventListener('pointerleave', function () {
      this.style.boxShadow = '';
      this.style.transform = '';
    });
  }

  /* form inputs: focus glow + label float */
  $$('input,textarea').forEach(function (inp) {
    inp.addEventListener('focus', function () {
      this.style.borderColor = 'var(--g)';
      this.style.boxShadow = '0 0 0 3px rgba(61,255,176,.18), 0 0 24px rgba(61,255,176,.14)';
    });
    inp.addEventListener('blur', function () {
      this.style.borderColor = '';
      this.style.boxShadow = '';
    });
  });

  /* footer links subtle motion */
  $$('footer a').forEach(function (a) {
    a.addEventListener('pointerenter', function () {
      this.style.transform = 'translateX(8px)';
      this.style.color = 'var(--g)';
    });
    a.addEventListener('pointerleave', function () {
      this.style.transform = '';
      this.style.color = '';
    });
  });

  /* brand logo subtle float in sticky header */
  var logoImg = document.querySelector('.lg img');
  if (logoImg) {
    logoImg.style.transition = 'transform .6s ease,filter .4s';
    logoImg.style.setProperty('--logo-pos', '0');
    window.addEventListener('scroll', function () {
      var scroll = window.scrollY;
      var maxScroll = 200;
      var ratio = Math.min(Math.max(scroll / maxScroll, -1), 1);
      var yOffset = ratio * 4;
      logoImg.style.transform = 'translateY(' + yOffset + 'px)';
    });
    logoImg.addEventListener('pointerenter', function () {
      this.style.transform = 'translateY(-6px) scale(1.03)';
      this.style.filter = 'drop-shadow(0 0 14px rgba(61,255,176,.6))';
    });
    logoImg.addEventListener('pointerleave', function () {
      this.style.transform = '';
      this.style.filter = '';
    });
  }

  /* ============ snowfall animation ============ */
  var snowContainer = $('#snow');
  function createSnowflake() {
    const size = Math.random() * 10 + 5;
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;
    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.animationDuration = `${Math.random() * 10 + 5}s`;
    snowflake.style.setProperty('--dx', `${Math.random() * 20 - 10}%`);
    snowContainer.appendChild(snowflake);
    setTimeout(() => {
      if (snowflake.parentNode) snowflake.remove();
    }, 12000);
  }
  function startSnowfall() {
    snowContainer.innerHTML = '';
    const interval = setInterval(() => {
      if (Math.random() > 0.95) createSnowflake();
    }, 100);
    return interval;
  }
  let snowInterval = startSnowfall();

  /* ============ mint leaves float (hero) ============ */
  var mintLeaves = $$('.mint-leaf');
  if (mintLeaves.length) {
    mintLeaves.forEach(leaf => {
      const img = leaf.querySelector('img');
      if (img) {
        img.style.filter = 'drop-shadow(0 8px 16px rgba(0,0,0,.6))';
        img.style.animation = 'mintFloat ease-in-out infinite';
      }
    });
  }

  /* ============ product card animations ============ */
  $$('.product-img').forEach(img => {
    img.style.setProperty('--di', 0);
    img.addEventListener('pointerenter', function() {
      img.style.transform = 'scale(1.12) translateY(-4px)';
      img.style.transition = 'transform .85s cubic-bezier(.2,.8,.2,1), filter .5s';
      img.style.filter = 'drop-shadow(0 20px 40px rgba(0,0,0,.7), drop-shadow(0 0 30px rgba(61,255,176,.4))';
    });
    img.addEventListener('pointerleave', function() {
      img.style.transform = '';
      img.style.filter = '';
      img.style.transition = '';
    });
  });

  /* ============ flip section animation ============ */
  var flipSection = $('.flip');
  if (flipSection.length) {
    flipSection.addEventListener('click', function() {
      this.classList.toggle('flipped');
    });
  }

  /* ============ kairo label 360 rotation ============ */
  var kairoLabel = $('.kairo-label');
  if (kairoLabel) {
    kairoLabel.addEventListener('pointerenter', function() {
      this.style.animationPlayState = 'paused';
      this.style.transform = 'scale(1.2) rotate(15deg)';
    });
    kairoLabel.addEventListener('pointerleave', function() {
      this.style.animationPlayState = '';
      this.style.transform = '';
    });
  }

  /* ============ pouch float animation ============ */
  var pouchElements = $$('.pouch-float');
  pouchElements.forEach(function(pouch) {
    pouch.style.animation = 'pouchRise ease-in-out infinite';
  });

})();
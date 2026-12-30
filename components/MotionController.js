'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionController() {
  const pathname = usePathname();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const progressRef = useRef(null);
  const topBtnRef = useRef(null);
  const topRingRef = useRef(null);
  const cursorGlowRef = useRef(null);

  // 1. Snappy Preloader (380ms -> instant feel)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => {
      setPreloaderDone(true);
      document.body.classList.add('is-loaded');
    }, reduce ? 50 : 380);
    return () => clearTimeout(t);
  }, []);

  // 2. Zero-Re-Render GPU Scroll Progress & Scroll-Top Ring + On-Demand GPU Cursor Glow
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (topBtnRef.current) {
        topBtnRef.current.classList.toggle('is-visible', y > 360);
      }
      if (topRingRef.current) {
        topRingRef.current.style.strokeDashoffset = (125.66 * (1 - ratio)).toFixed(2);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    // Pure GPU translate3d cursor glow (desktop only, stops rAF immediately when idle!)
    const glow = cursorGlowRef.current;
    let gx = -400, gy = -400, gtx = -400, gty = -400, glowRaf = null;
    const onPointerMove = (e) => {
      if (!glow || reduce || isTouch || window.innerWidth < 1024) return;
      glow.style.opacity = '0.75';
      gtx = e.clientX - 160;
      gty = e.clientY - 160;
      if (!glowRaf) {
        const step = () => {
          gx += (gtx - gx) * 0.16;
          gy += (gty - gy) * 0.16;
          glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
          if (Math.abs(gtx - gx) > 0.6 || Math.abs(gty - gy) > 0.6) {
            glowRaf = requestAnimationFrame(step);
          } else {
            glowRaf = null;
          }
        };
        glowRaf = requestAnimationFrame(step);
      }
    };
    if (!reduce && !isTouch) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (glowRaf) cancelAnimationFrame(glowRaf);
    };
  }, []);

  // 3. Lightweight Per-Route Animations (Observers, Brush Underlines, Counters, Hero Seal 3D Tilt, Button Ripple)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const cleanups = [];

    // 3a. Hand-drawn golden brush underline under gold highlight spans
    document.querySelectorAll('h2 .text-gold, h2 .text-gold-light, .page-hero h1 .text-gold').forEach((span) => {
      if (span.querySelector('.gold-brush-svg')) return;
      span.classList.add('gold-brush-wrap');
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'gold-brush-svg');
      svg.setAttribute('viewBox', '0 0 220 14');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = `<path class="gold-brush-path" d="M3 10 Q 58 2, 114 7 T 217 6"/>`;
      span.appendChild(svg);
    });

    // 3b. Photo scale reveal + Journey step indices + Stagger classes
    document.querySelectorAll('.campus-frame, .gallery-card').forEach((el) => el.classList.add('img-curtain'));
    document.querySelectorAll('.journey-track').forEach((track) => {
      track.querySelectorAll('.journey-step').forEach((step, idx) => step.style.setProperty('--step-i', String(idx)));
    });

    const staggerGroups = [
      '.service-grid .service-detail-card',
      '.about-values .value-card',
      '.gallery-grid .gallery-card',
      '.stats-grid .stat-card',
      '.journey-track .journey-step',
      '.mini-features .mini-feat',
      '.home-staff-grid .home-staff-chip',
      '.compare-grid .compare-card'
    ];
    staggerGroups.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add('stagger-child');
        el.style.setProperty('--stagger', `${idx * 55}ms`);
      });
    });

    // 3c. Single IntersectionObserver for reveals, brushes, photo zoom, rating bars
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible', 'is-drawn');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );
    document
      .querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .stagger-child, .gold-brush-wrap, .img-curtain, .rating-hero-card')
      .forEach((el) => {
        if (!el.closest('.hero')) obs.observe(el);
        else el.classList.add('is-visible', 'is-drawn');
      });
    cleanups.push(() => obs.disconnect());

    // 3d. Smooth Animated Counters
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const duration = reduce ? 0 : 1000;
          const start = performance.now();
          const tick = (now) => {
            const t = duration ? Math.min((now - start) / duration, 1) : 1;
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          counterObs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll('.counter').forEach((c) => counterObs.observe(c));
    cleanups.push(() => counterObs.disconnect());

    // 3e. Selective 3D Medallion Tilt on Hero Official Logo (0% idle CPU)
    if (!reduce && !isTouch) {
      document.querySelectorAll('.seal-halo-wrap .seal-badge').forEach((seal) => {
        const onMove = (e) => {
          const r = seal.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          seal.style.transform = `perspective(520px) rotateY(${(x * 18).toFixed(1)}deg) rotateX(${(-y * 18).toFixed(1)}deg) scale(1.05)`;
        };
        const onLeave = () => { seal.style.transform = ''; };
        seal.addEventListener('pointermove', onMove);
        seal.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          seal.removeEventListener('pointermove', onMove);
          seal.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    // 3f. Crisp Button Ripple on Click
    if (!reduce) {
      document.querySelectorAll('.btn-cta-gold, .btn-gold-sm, .btn-cta-dark, .btn-grade-ask').forEach((btn) => {
        const onDown = (e) => {
          const r = btn.getBoundingClientRect();
          const size = Math.max(r.width, r.height) * 0.55;
          const rip = document.createElement('span');
          rip.className = 'btn-ripple';
          rip.style.width = `${size}px`;
          rip.style.height = `${size}px`;
          rip.style.left = `${e.clientX - r.left - size / 2}px`;
          rip.style.top = `${e.clientY - r.top - size / 2}px`;
          btn.appendChild(rip);
          setTimeout(() => rip.remove(), 580);
        };
        btn.addEventListener('pointerdown', onDown);
        cleanups.push(() => btn.removeEventListener('pointerdown', onDown));
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="cursor-glow" ref={cursorGlowRef} aria-hidden="true" />

      {/* Official Logo Preloader with Animated Golden Ring */}
      <div className={`preloader${preloaderDone ? ' is-done' : ''}`} id="preloader" aria-hidden="true">
        <div className="preloader-seal-wrap">
          <div className="preloader-ring-box">
            <svg className="preloader-gold-ring" viewBox="0 0 210 210" aria-hidden="true">
              <circle className="pgr-track" cx="105" cy="105" r="98" />
              <circle className="pgr-draw" cx="105" cy="105" r="98" />
            </svg>
            <div className="seal-badge seal-xl seal-preloader">
              <img src="/assets/altincinar-logo.png" alt="" className="seal-art" />
              <span className="seal-sheen" />
            </div>
          </div>
          <p className="preloader-tagline">Eğitimle Güçlü Yarınlara...</p>
        </div>
      </div>

      {/* Golden Ring Scroll-to-Top Button (Direct DOM ref -> 0 React re-renders) */}
      <button
        type="button"
        ref={topBtnRef}
        className="scroll-top-btn"
        aria-label="Yukarı Çık"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg className="scroll-top-ring" viewBox="0 0 48 48" aria-hidden="true">
          <circle className="ring-track" cx="24" cy="24" r="20" />
          <circle className="ring-bar" ref={topRingRef} cx="24" cy="24" r="20" />
        </svg>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { SITE } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';

const LIGHT_DOTS = Array.from({ length: 13 }, (_, i) => i);

export default function NewYearGui() {
  const { newYearOn, toggleNewYear, nyModalOpen, setNyModalOpen, launchConfetti, openRegisterModal, showToast } = useSite();
  const snowRef = useRef(null);
  const miniTimerRef = useRef(null);
  const dRef = useRef(null);
  const hRef = useRef(null);
  const mRef = useRef(null);
  const sRef = useRef(null);

  // Direct DOM countdown update -> 0 React re-renders per second!
  useEffect(() => {
    const target = new Date('2027-01-01T00:00:00+03:00').getTime();
    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        if (miniTimerRef.current) miniTimerRef.current.textContent = 'Hoş Geldin 2027!';
        if (dRef.current) dRef.current.textContent = '20';
        if (hRef.current) hRef.current.textContent = '27';
        if (mRef.current) mRef.current.textContent = '★';
        if (sRef.current) sRef.current.textContent = '★';
        return;
      }
      const pad = (n) => String(n).padStart(2, '0');
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      if (miniTimerRef.current) miniTimerRef.current.textContent = `${d}g ${pad(h)}s ${pad(m)}d`;
      if (dRef.current) dRef.current.textContent = pad(d);
      if (hRef.current) hRef.current.textContent = pad(h);
      if (mRef.current) mRef.current.textContent = pad(m);
      if (sRef.current) sRef.current.textContent = pad(s);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  // Ultra-lightweight snow (26 soft flakes, pauses when hidden or OFF)
  useEffect(() => {
    const canvas = snowRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!newYearOn || reduce) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let sw = (canvas.width = window.innerWidth);
    let sh = (canvas.height = window.innerHeight);
    let rafId = null;

    const onResize = () => {
      sw = canvas.width = window.innerWidth;
      sh = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const flakes = Array.from({ length: 26 }, () => ({
      x: Math.random() * sw,
      y: Math.random() * sh,
      r: 1.4 + Math.random() * 2.1,
      vy: 0.45 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      freq: 0.01 + Math.random() * 0.012
    }));

    const draw = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, sw, sh);
      ctx.fillStyle = 'rgba(255, 252, 245, 0.58)';
      ctx.beginPath();
      for (const f of flakes) {
        f.phase += f.freq;
        f.y += f.vy;
        f.x += Math.sin(f.phase) * 0.38;
        if (f.y > sh + 8) { f.y = -8; f.x = Math.random() * sw; }
        if (f.x < -8) f.x = sw + 8;
        if (f.x > sw + 8) f.x = -8;
        ctx.moveTo(f.x + f.r, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
      ctx.fill();
      rafId = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(draw);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      ctx.clearRect(0, 0, sw, sh);
    };
  }, [newYearOn]);

  return (
    <>
      <div className="ny-topbar" id="nyTopbar" role="region" aria-label="2027 Yeni Yıl Duyurusu">
        <div className="ny-topbar-inner">
          <div className="ny-topbar-left">
            <span className="ny-year-pill">★ 2027</span>
            <span className="ny-topbar-text">
              <strong>Mutlu Yıllar!</strong> Yeni Yıl &amp; 2. Dönem Erken Kayıt Avantajları Başladı · <strong>{SITE.phoneDisplay}</strong>
            </span>
          </div>
          <div className="ny-topbar-actions">
            <span className="ny-mini-timer" ref={miniTimerRef}>--g --s --d</span>
            <button type="button" className="ny-card-trigger" onClick={() => setNyModalOpen(true)}>
              Tebrik Kartı
            </button>
            <button
              type="button"
              className="ny-close-x"
              title="Yeni Yıl Modunu Kapat"
              aria-label="Yeni Yıl Modunu Kapat"
              onClick={() => toggleNewYear(false, true)}
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div className="ny-garland" aria-hidden="true">
        {LIGHT_DOTS.map((i) => <span key={i} className="ny-light-dot" />)}
      </div>

      <canvas className="snow-canvas" ref={snowRef} aria-hidden="true" />

      <div
        className={`modal-backdrop${nyModalOpen ? ' is-open' : ''}`}
        aria-hidden={!nyModalOpen}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) setNyModalOpen(false); }}
      >
        <div className="modal-card ny-modal-card">
          <button type="button" className="modal-close" aria-label="Kapat" onClick={() => setNyModalOpen(false)}>×</button>
          <img src="/assets/altincinar-logo.png" alt="Altınçınar Eğitim Kurumları" className="ny-modal-crest" />
          <div className="modal-badge">ALTINÇINAR · 2027 YENİ YIL TEBRİĞİ</div>
          <h2>Yeni Yılda Başarı, Sağlık ve Mutluluk!</h2>
          <p className="modal-sub">
            <strong>Altınçınar Eğitim Kurumları</strong> ailesi olarak öğrencilerimize ve velilerimize 2027 yılında hayallerine bir adım daha yaklaştıkları harika bir yıl dileriz.
          </p>
          <div className="ny-countdown-grid">
            <div className="ny-cd-box"><strong ref={dRef}>--</strong><span>Gün</span></div>
            <div className="ny-cd-box"><strong ref={hRef}>--</strong><span>Saat</span></div>
            <div className="ny-cd-box"><strong ref={mRef}>--</strong><span>Dakika</span></div>
            <div className="ny-cd-box"><strong ref={sRef}>--</strong><span>Saniye</span></div>
          </div>
          <div className="success-actions" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-cta-gold"
              onClick={() => { launchConfetti(); showToast('Mutlu Yıllar 2027!'); }}
            >
              Konfeti Patlat
            </button>
            <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline">Ara: {SITE.phoneDisplay}</a>
            <button
              type="button"
              className="btn btn-cta-dark"
              onClick={() => { setNyModalOpen(false); openRegisterModal(''); }}
            >
              Erken Kayıt Al
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

'use client';

import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { SITE } from '@/lib/siteData';

const SiteContext = createContext(null);
const NY_KEY = 'altincinar_newyear_2027';

export function SiteProvider({ children }) {
  const [newYearOn, setNewYearOn] = useState(true);
  const [nyModalOpen, setNyModalOpen] = useState(false);
  const [registerModal, setRegisterModal] = useState({ open: false, presetGrade: '' });
  const [subjectKey, setSubjectKey] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef(null);
  const confettiRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2700);
  }, []);

  const launchConfetti = useCallback(() => {
    const canvas = confettiRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#c89a38', '#eccd72', '#0e3824', '#5e9b47', '#ffffff', '#0e2238'];
    const pieces = Array.from({ length: 110 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 15,
      vy: -6 - Math.random() * 11,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 14,
      life: 1
    }));
    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.012;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.life;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.55);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(NY_KEY);
      if (saved === 'off') setNewYearOn(false);
      else if (saved === 'on') setNewYearOn(true);
    } catch {}
  }, []);

  useEffect(() => {
    document.body.classList.toggle('newyear-on', newYearOn);
    try {
      localStorage.setItem(NY_KEY, newYearOn ? 'on' : 'off');
    } catch {}
  }, [newYearOn]);

  const toggleNewYear = useCallback((forceState, announce = true) => {
    setNewYearOn((prev) => {
      const next = typeof forceState === 'boolean' ? forceState : !prev;
      if (announce) {
        showToast(next ? '2027 Yeni Yıl Modu açıldı!' : 'Yeni Yıl Modu kapatıldı (üstten tekrar açabilirsiniz).');
      }
      return next;
    });
  }, [showToast]);

  const openRegisterModal = useCallback((presetGrade = '') => {
    setRegisterModal({ open: true, presetGrade });
  }, []);

  const closeRegisterModal = useCallback(() => {
    setRegisterModal((prev) => ({ ...prev, open: false }));
  }, []);

  const openSubjectModal = useCallback((key) => setSubjectKey(key), []);
  const closeSubjectModal = useCallback(() => setSubjectKey(null), []);
  const openLightbox = useCallback((item) => setLightbox(item), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const copyPhone = useCallback(async (val = SITE.phoneDisplay) => {
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Numara kopyalandı: ${val}`);
    } catch {
      showToast(`Aramak için: ${val}`);
    }
  }, [showToast]);

  useEffect(() => {
    const anyModal = registerModal.open || Boolean(subjectKey) || Boolean(lightbox) || nyModalOpen;
    document.body.style.overflow = anyModal ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setRegisterModal((prev) => ({ ...prev, open: false }));
        setSubjectKey(null);
        setLightbox(null);
        setNyModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [registerModal.open, subjectKey, lightbox, nyModalOpen]);

  return (
    <SiteContext.Provider
      value={{
        newYearOn,
        toggleNewYear,
        nyModalOpen,
        setNyModalOpen,
        registerModal,
        openRegisterModal,
        closeRegisterModal,
        subjectKey,
        openSubjectModal,
        closeSubjectModal,
        lightbox,
        openLightbox,
        closeLightbox,
        toastMsg,
        toastVisible,
        showToast,
        launchConfetti,
        copyPhone,
        confettiRef
      }}
    >
      {children}
      <canvas className="confetti-canvas" ref={confettiRef} aria-hidden="true" />
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

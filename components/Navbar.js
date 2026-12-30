'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, getAnkaraOpenStatus } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';

export default function Navbar() {
  const pathname = usePathname();
  const { newYearOn, toggleNewYear, openRegisterModal } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [liveStatus, setLiveStatus] = useState({ isOpen: true, label: 'Keçiören' });
  const ddRef = useRef(null);

  useEffect(() => {
    setLiveStatus(getAnkaraOpenStatus());
    const interval = setInterval(() => setLiveStatus(getAnkaraOpenStatus()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const s = window.scrollY > 36;
      setScrolled(s);
      document.body.classList.toggle('is-scrolled-nav', s);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDdOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setDdOpen(false);
    };
    document.addEventListener('click', onOutside);
    return () => document.removeEventListener('click', onOutside);
  }, []);

  const isCurrent = (href) => pathname === href;
  const kurumsalActive = ['/hakkimizda', '/basarilarimiz', '/duyurular'].includes(pathname);

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`} id="navbar">
      <div className="container nav-inner">
        <Link href="/" className="brand" aria-label="Altınçınar Eğitim Kurumları Ana Sayfa">
          <span className="seal-badge seal-sm">
            <img src="/assets/altincinar-logo-sm.png" alt="Altınçınar Eğitim Kurumları Logosu" className="seal-art" />
          </span>
          <span className="brand-text">
            <strong><span className="t-gold-solid">ALTIN</span>ÇINAR</strong>
            <small>KEÇİÖREN · 1–8. SINIF</small>
          </span>
        </Link>

        <nav className={`nav-links${menuOpen ? ' is-open' : ''}`} id="navLinks" aria-label="Ana Menü">
          <Link href="/" className={isCurrent('/') ? 'is-current' : ''}>Ana Sayfa</Link>
          <Link href="/programlar" className={isCurrent('/programlar') ? 'is-current' : ''}>Programlar</Link>
          <Link href="/lgs" className={isCurrent('/lgs') ? 'is-current' : ''}>LGS 2027</Link>
          <Link href="/hizmetler" className={isCurrent('/hizmetler') ? 'is-current' : ''}>Hizmetler</Link>

          <div className={`nav-dropdown${ddOpen ? ' is-open' : ''}`} ref={ddRef}>
            <button
              type="button"
              className="nav-dropdown-trigger"
              aria-expanded={ddOpen}
              style={kurumsalActive ? { color: 'var(--gold-deep)' } : undefined}
              onClick={() => setDdOpen((v) => !v)}
            >
              <span>Kurumsal</span>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className="nav-dropdown-menu">
              <Link href="/hakkimizda" className={isCurrent('/hakkimizda') ? 'is-current' : ''}>
                <strong>Hakkımızda &amp; Galeri</strong>
                <small>Kurumumuz ve eğitim yaklaşımımız</small>
              </Link>
              <Link href="/basarilarimiz" className={isCurrent('/basarilarimiz') ? 'is-current' : ''}>
                <strong>Başarılar &amp; 5,0★ Yorumlar</strong>
                <small>33/33 gerçek Google değerlendirmesi</small>
              </Link>
              <Link href="/duyurular" className={isCurrent('/duyurular') ? 'is-current' : ''}>
                <strong>Duyurular &amp; Takvim</strong>
                <small>Deneme tarihleri, duyurular &amp; SSS</small>
              </Link>
            </div>
          </div>

          <Link href="/iletisim" className={isCurrent('/iletisim') ? 'is-current' : ''}>İletişim</Link>
        </nav>

        <div className="nav-actions">
          <span className={`live-status${liveStatus.isOpen ? '' : ' is-closed'}`} id="liveStatus" title="Keçiören Subayevleri çalışma durumu">
            <span className="status-dot" />
            <span className="status-label">{liveStatus.label}</span>
          </span>

          <a href={`tel:${SITE.phoneTel}`} className="btn btn-phone-sm" aria-label={`Hemen Ara ${SITE.phoneDisplay}`}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{SITE.phoneDisplay}</span>
          </a>

          <button type="button" className="btn btn-gold-sm" onClick={() => openRegisterModal('')}>
            Ön Kayıt
          </button>

          <button
            type="button"
            className={`ny-toggle-btn${newYearOn ? ' is-on' : ''}`}
            id="newYearToggle"
            title="2027 Yeni Yıl Temasını Aç / Kapat"
            aria-pressed={newYearOn}
            onClick={() => toggleNewYear(!newYearOn, true)}
          >
            <span className="ny-toggle-icon" aria-hidden="true">❄</span>
            <span className="ny-toggle-label">{newYearOn ? '2027 Açık' : '2027'}</span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            id="menuToggle"
            aria-label="Menüyü Aç"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

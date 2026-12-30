'use client';

import { useState, useEffect } from 'react';
import { SITE, HOURS_LIST } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';

export function PageHeroCrest({ text = 'ALTINÇINAR EĞİTİM KURUMLARI · KEÇİÖREN' }) {
  return (
    <div className="page-hero-crest">
      <img src="/assets/altincinar-logo-sm.png" alt="Altınçınar Eğitim Kurumları Resmi Logosu" />
      <span>{text}</span>
    </div>
  );
}

export function BranchCard({ style }) {
  const { copyPhone } = useSite();
  const [today, setToday] = useState(-1);

  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  return (
    <div className="branch-card reveal-on-scroll" id="branchCard" style={style}>
      <div className="branch-info">
        <div>
          <span className="modal-badge">KEÇİÖREN / ANKARA · GOOGLE 5,0★ (33 YORUM)</span>
          <h3>{SITE.officialName}</h3>
          <p className="branch-address">{SITE.address} ({SITE.plusCode})</p>
          <div className="hours-grid">
            {HOURS_LIST.map((h) => (
              <div key={h.day} className={`hours-row${h.d === today ? ' is-today' : ''}`}>
                <span>{h.day}</span>
                <strong>{h.val}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="branch-actions">
          <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-gold">Ara: {SITE.phoneDisplay}</a>
          <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cta-outline">
            Google Haritalar’da Yol Tarifi
          </a>
          <button type="button" className="btn btn-phone-sm" onClick={() => copyPhone(SITE.phoneDisplay)}>
            Numarayı Kopyala
          </button>
        </div>
      </div>
      <div className="branch-map">
        <iframe
          src={SITE.osmEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Altınçınar Eğitim Kurumları Keçiören Harita"
        />
      </div>
    </div>
  );
}

export function SubjectsStrip() {
  const { openSubjectModal } = useSite();
  return (
    <div className="subjects-card reveal-on-scroll">
      <button type="button" className="subject-item tilt-card" onClick={() => openSubjectModal('turkce')}>
        <span className="subject-icon bg-crimson">
          <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.6">
            <path d="M12 10h20a4 4 0 0 1 4 4v24H16a4 4 0 0 0-4 4V10z" />
            <line x1="19" y1="18" x2="29" y2="18" />
            <line x1="19" y1="24" x2="27" y2="24" />
          </svg>
        </span>
        <span className="subject-label">TÜRKÇE</span>
        <span className="subject-hint">İncele →</span>
      </button>

      <button type="button" className="subject-item tilt-card" onClick={() => openSubjectModal('matematik')}>
        <span className="subject-icon bg-blue">
          <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.6">
            <rect x="9" y="9" width="30" height="30" rx="6" />
            <line x1="24" y1="9" x2="24" y2="39" />
            <line x1="9" y1="24" x2="39" y2="24" />
            <path d="M16.5 14v5M14 16.5h5" />
            <path d="M29 16.5h5" />
            <path d="M14.5 29.5l4 4M18.5 29.5l-4 4" />
            <path d="M29 30h5M29 33.5h5" />
          </svg>
        </span>
        <span className="subject-label">MATEMATİK</span>
        <span className="subject-hint">İncele →</span>
      </button>

      <button type="button" className="subject-item tilt-card" onClick={() => openSubjectModal('ingilizce')}>
        <span className="subject-icon bg-green">
          <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M8 15c0-3.3 2.7-6 6-6h12c3.3 0 6 2.7 6 6v8c0 3.3-2.7 6-6 6h-6l-6 5v-5c-3.3 0-6-2.7-6-6v-8z" />
            <text x="15" y="23.5" fill="white" stroke="none" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans">A</text>
            <text x="30" y="29" fill="white" stroke="none" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans">Z</text>
          </svg>
        </span>
        <span className="subject-label">İNGİLİZCE</span>
        <span className="subject-hint">İncele →</span>
      </button>

      <button type="button" className="subject-item tilt-card" onClick={() => openSubjectModal('sosyal')}>
        <span className="subject-icon bg-orange">
          <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5">
            <circle cx="24" cy="22" r="12" />
            <ellipse cx="24" cy="22" rx="5.5" ry="12" />
            <line x1="12" y1="22" x2="36" y2="22" />
            <path d="M16 37h16M24 34v3" />
          </svg>
        </span>
        <span className="subject-label">SOSYAL</span>
        <span className="subject-hint">İncele →</span>
      </button>

      <button type="button" className="subject-item tilt-card" onClick={() => openSubjectModal('fen')}>
        <span className="subject-icon bg-purple">
          <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M19 10h10" />
            <path d="M21 10v10l-8.5 14.5A3 3 0 0 0 15.1 39h17.8a3 3 0 0 0 2.6-4.5L27 20V10" />
            <circle cx="21" cy="28" r="1.4" fill="white" stroke="none" />
            <circle cx="28" cy="24" r="1.8" fill="white" stroke="none" />
          </svg>
        </span>
        <span className="subject-label">FEN BİLİMLERİ</span>
        <span className="subject-hint">İncele →</span>
      </button>
    </div>
  );
}

export function FaqAccordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div className="faq-list reveal-on-scroll">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <span>{item.q}</span>
              <span className="faq-plus">+</span>
            </button>
            <div className="faq-a" style={{ maxHeight: isOpen ? '320px' : '0px' }}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StaffIcon({ type }) {
  if (type === 'crown') {
    return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z" /></svg>;
  }
  if (type === 'book') {
    return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>;
  }
  if (type === 'compass') {
    return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>;
  }
  if (type === 'math') {
    return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="4" y="4" width="16" height="16" rx="3" /><line x1="12" y1="4" x2="12" y2="20" /><line x1="4" y1="12" x2="20" y2="12" /></svg>;
  }
  if (type === 'globe') {
    return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><line x1="3" y1="12" x2="21" y2="12" /></svg>;
  }
  return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
}

export function QuotaRibbon({ title, subtitle, buttonText = 'Kontenjan Ayır', presetGrade = '', showMegaphone = false }) {
  const { openRegisterModal } = useSite();
  return (
    <section className="cta-banner-section">
      <div className="container">
        <div className="quota-ribbon reveal-on-scroll">
          {showMegaphone && (
            <div className="megaphone-wrap" aria-hidden="true">
              <span className="sound-wave wave-1" />
              <span className="sound-wave wave-2" />
              <svg className="megaphone-svg" viewBox="0 0 64 64" width="52" height="52" fill="none">
                <path d="M12 28L40 16V44L12 34V28Z" fill="#0d3321" stroke="#082015" strokeWidth="2.5" />
                <path d="M40 16L48 12V48L40 44V16Z" fill="#2e7042" stroke="#082015" strokeWidth="2.5" />
                <rect x="8" y="27" width="7" height="10" rx="2.5" fill="#fde047" stroke="#082015" strokeWidth="2.2" />
                <path d="M18 36L22 49H16L13 35" fill="#0d3321" stroke="#082015" strokeWidth="2.2" />
              </svg>
            </div>
          )}
          <div className="quota-copy">
            <strong>{title}</strong>
            <span>{subtitle}</span>
          </div>
          <button type="button" className="btn btn-cta-dark" onClick={() => openRegisterModal(presetGrade)}>
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}

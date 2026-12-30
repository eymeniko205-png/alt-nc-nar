'use client';

import Link from 'next/link';
import { SITE, FOOTER_SEO_TAGS } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';

export default function Footer() {
  const { copyPhone } = useSite();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top reveal-on-scroll">
          <div className="footer-brand">
            <div className="seal-badge seal-md">
              <img src="/assets/altincinar-logo.png" alt="Altınçınar Eğitim Kurumları Logosu" className="seal-art" />
            </div>
            <div>
              <strong><span className="t-gold-solid">ALTIN</span>ÇINAR EĞİTİM KURUMLARI</strong>
              <p className="footer-slogan">Eğitimle Güçlü Yarınlara...</p>
            </div>
          </div>

          <div className="footer-quick-links">
            <Link href="/">Ana Sayfa</Link>
            <Link href="/programlar">Programlar</Link>
            <Link href="/lgs">LGS 2027</Link>
            <Link href="/hizmetler">Hizmetler</Link>
            <Link href="/basarilarimiz">Başarılar</Link>
            <Link href="/hakkimizda">Hakkımızda</Link>
            <Link href="/duyurular">Duyurular</Link>
            <Link href="/iletisim">İletişim</Link>
          </div>
        </div>

        <div className="footer-pill reveal-on-scroll">
          <div className="footer-item">
            <span className="footer-icon-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div className="footer-info">
              <small>ADRES (KEÇİÖREN / ANKARA)</small>
              <p>{SITE.address}</p>
            </div>
          </div>

          <div className="footer-divider" aria-hidden="true" />

          <div className="footer-item">
            <span className="footer-icon-circle pulse-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div className="footer-info">
              <small>İLETİŞİM &amp; WHATSAPP</small>
              <div className="phone-copy-wrap">
                <a href={`tel:${SITE.phoneTel}`} className="footer-phone">{SITE.phoneDisplay}</a>
                <button type="button" className="copy-btn" onClick={() => copyPhone(SITE.phoneDisplay)}>
                  Kopyala
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Semantik SEO Anahtar Kelimeler */}
        <div className="footer-keywords-wrap reveal-on-scroll" aria-label="Eğitim Konuları ve Anahtar Kelimeler">
          <span className="footer-keywords-label">Eğitim Programları &amp; Öne Çıkan Başlıklar</span>
          <div className="footer-keywords-list">
            {FOOTER_SEO_TAGS.map((tag) => (
              <Link key={tag.label} href={tag.href} className="seo-kw-pill">
                {tag.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026–2027 Altınçınar Eğitim Kurumları · Keçiören Subayevleri / Ankara</span>
          <span>Geleceğe Güçlü Adımlar</span>
        </div>
      </div>
    </footer>
  );
}

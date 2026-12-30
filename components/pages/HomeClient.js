'use client';

import Link from 'next/link';
import { SITE, REVIEWS_LIST } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';
import { BranchCard, SubjectsStrip, QuotaRibbon } from '@/components/SharedBlocks';

export default function HomeClient() {
  const { openRegisterModal } = useSite();
  const marqueeReviews = [...REVIEWS_LIST.slice(0, 5), ...REVIEWS_LIST.slice(0, 5)];

  return (
    <main id="top">
      {/* Hero — Gerçek Bina & Kurumsal Editoryal Vitrin */}
      <section className="hero hero-editorial">
        <div className="hero-editorial-bg" aria-hidden="true" />
        <div className="aurora-orb aurora-1" aria-hidden="true" />
        <div className="aurora-orb aurora-2" aria-hidden="true" />

        <div className="slogan-ribbon reveal-right">
          <span className="ribbon-shimmer" />
          <span>GELECEĞE</span>
          <strong>GÜÇLÜ ADIMLAR!</strong>
        </div>

        <div className="container hero-content hero-split-grid">
          <div className="hero-left">
            <Link href="/basarilarimiz" className="trust-pill reveal-up">
              <span className="trust-stars" aria-label="5 yıldız">★★★★★</span>
              <strong>5,0 / 5</strong>
              <span className="trust-sep">·</span>
              <span>33 Gerçek Google Yorumu</span>
            </Link>

            <div className="hero-seal-row reveal-up delay-1">
              <div className="seal-halo-wrap">
                <span className="halo-ring halo-ring-outer" aria-hidden="true" />
                <span className="halo-ring halo-ring-inner" aria-hidden="true" />
                <div className="seal-badge seal-md">
                  <img src="/assets/altincinar-logo.png" alt="Altınçınar Eğitim Kurumları Resmi Logosu" className="seal-art" />
                  <span className="seal-sheen" />
                </div>
              </div>
              <div className="hero-seal-meta">
                <span className="location-tag">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Subayevleri / Keçiören · Ankara
                </span>
                <span className="meb-note">{SITE.officialName}</span>
              </div>
            </div>

            <h1 className="hero-title">
              <span className="title-line title-green reveal-up delay-1">YENİ DÖNEME</span>
              <span className="title-line title-gold reveal-up delay-2">BAŞLIYORUZ!</span>
            </h1>

            <div className="grade-ribbon reveal-up delay-3">
              <span className="ribbon-sparkle" aria-hidden="true">★</span>
              <span>1–8. SINIF · İLKOKUL · ORTAOKUL · LGS</span>
              <span className="ribbon-sparkle" aria-hidden="true">★</span>
            </div>

            <ul className="hero-checklist">
              {[
                'HTS & LGS Deneme Sınavları',
                'Birebir Ödev Yaptırma & Etüt',
                'Konu Tamamlama & Eksik Analizi',
                'Özel Ders & Butik Sınıf Grupları'
              ].map((item, idx) => (
                <li key={item} className={`check-item reveal-up delay-${Math.min(idx + 3, 5)}`}>
                  <span className="check-circle" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="hero-cta-row reveal-up delay-5">
              <button type="button" className="btn btn-cta-gold magnetic" onClick={() => openRegisterModal('')}>
                <span>Ücretsiz Bilgi &amp; Ön Kayıt</span>
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </button>
              <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline magnetic">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="hero-showcase-right reveal-right delay-2">
            <div className="hero-real-card">
              <div className="hero-real-photo-wrap">
                <img
                  src="/assets/dershane-cephe.jpg"
                  alt="Özel Subayevleri Altınçınar Kişisel Gelişim Kursu gerçek bina girişi"
                  className="hero-real-photo"
                />
                <div className="hero-real-pill-top">
                  <span className="hero-live-dot" /> MEB Onaylı Kurum
                </div>
              </div>
              <div className="hero-real-footer">
                <div>
                  <strong>5,0 ★ Google Puanı</strong>
                  <small>33 yorumun tamamı 5 yıldız</small>
                </div>
                <span className="hero-real-tag">LGS &amp; HTS</span>
              </div>
            </div>
          </div>
        </div>

        <a href="#kategoriler" className="scroll-indicator" aria-label="Aşağı Kaydır">
          <span className="scroll-mouse" />
        </a>
      </section>

      {/* 5 Pillars */}
      <section className="pillars-section" id="kategoriler">
        <div className="container">
          <div className="pillars-card reveal-on-scroll">
            <Link href="/programlar#ilkokul" className="pillar-item">
              <span className="pillar-icon navy-gold">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="10" r="3" /><circle cx="15" cy="10" r="3" /><path d="M4 19c0-2.8 2.2-5 5-5s5 2.2 5 5" /><path d="M13 14.3c.6-.2 1.3-.3 2-.3 2.8 0 5 2.2 5 5" /></svg>
              </span>
              <strong>İlkokul</strong><small>1–4. Sınıf</small>
            </Link>
            <Link href="/programlar#ortaokul" className="pillar-item">
              <span className="pillar-icon navy-gold">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
              </span>
              <strong>Ortaokul</strong><small>5–8. Sınıf</small>
            </Link>
            <Link href="/lgs" className="pillar-item">
              <span className="pillar-icon gold-solid">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.1"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
              </span>
              <strong>LGS Hazırlık</strong><small>Deneme &amp; Kamp</small>
            </Link>
            <Link href="/hizmetler" className="pillar-item">
              <span className="pillar-icon navy-gold">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="m9 10 2 2 4-4" /></svg>
              </span>
              <strong>Özel Ders</strong><small>Birebir Destek</small>
            </Link>
            <Link href="/hizmetler" className="pillar-item">
              <span className="pillar-icon navy-gold">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
              </span>
              <strong>Butik Gruplar</strong><small>Az Kişilik Sınıf</small>
            </Link>
          </div>
        </div>
      </section>

      {/* Real Keçiören Building Showcase */}
      <section className="campus-section">
        <div className="container">
          <div className="campus-grid">
            <div className="campus-visual reveal-left">
              <div className="campus-frame">
                <img src="/assets/dershane-cephe.jpg" alt="Özel Subayevleri Altınçınar Kişisel Gelişim Kursu gerçek bina girişi" className="campus-img" />
                <div className="campus-float-badge">
                  <span className="float-stars">★★★★★</span>
                  <div>
                    <strong>5,0 Puan · %100 Memnuniyet</strong>
                    <small>33/33 Google Değerlendirmesi</small>
                  </div>
                </div>
                <div className="access-chip">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="12" cy="12" r="9" /><path d="m9 12 2 2 4-4" /></svg>
                  Engelsiz Giriş &amp; Otopark
                </div>
              </div>
            </div>

            <div className="campus-copy reveal-right">
              <span className="eyebrow">GELECEĞİNİZ İÇİN DOĞRU ADRES</span>
              <h2>Subayevleri’nin Güvenilir <span className="text-gold">Eğitim Yuvası</span></h2>
              <p className="campus-lead">
                Deneyimli eğitim ekibimizle, Keçiören Kavacık Subayevleri’nde 1’den 8. sınıfa kadar öğrencilerimizin akademik ve kişisel gelişimini yakından takip ediyoruz.
              </p>

              <div className="mini-features">
                <div className="mini-feat">
                  <span className="mini-feat-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  </span>
                  <div>
                    <strong>MEB Onaylı Kurumsal Yapı</strong>
                    <small>{SITE.officialName} · Şehit Makbule Sk. No:47</small>
                  </div>
                </div>
                <div className="mini-feat">
                  <span className="mini-feat-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                  </span>
                  <div>
                    <strong>Saat &amp; Gün Farketmeksizin İlgi</strong>
                    <small>Haftanın 7 günü açık eğitim, düzenli veli görüşmeleri ve yaz okulu</small>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/hakkimizda" className="btn btn-cta-outline">Hakkımızda &amp; Galeri →</Link>
                <Link href="/hizmetler" className="btn btn-cta-gold">Tüm Hizmetlerimiz</Link>
              </div>
            </div>
          </div>

          {/* Yemek & Servis Stage — Temiz Tam Genişlik */}
          <div className="services-stage services-stage-clean">
            <div className="services-card reveal-on-scroll">
              <div className="service-box">
                <div className="service-icon-ring">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 11v12M11 11v7a3 3 0 0 0 6 0v-7M14 23v14" />
                    <circle cx="25" cy="24" r="8" />
                    <path d="M35 11v26M35 11c3 2 4 6 4 10h-4" />
                  </svg>
                </div>
                <div className="service-text">
                  <h3>YEMEK</h3>
                  <p>Sağlıklı ve dengeli yemek hizmeti</p>
                  <span className="service-tag">Günlük Taze &amp; Hijyenik</span>
                </div>
              </div>
              <div className="service-divider" aria-hidden="true" />
              <div className="service-box">
                <div className="service-icon-ring bus-anim">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="10" y="10" width="28" height="24" rx="5" />
                    <line x1="10" y1="22" x2="38" y2="22" />
                    <circle cx="16.5" cy="28" r="2" fill="white" stroke="none" />
                    <circle cx="31.5" cy="28" r="2" fill="white" stroke="none" />
                    <path d="M14 34v3M34 34v3" />
                    <line x1="18" y1="14" x2="30" y2="14" opacity="0.7" />
                  </svg>
                </div>
                <div className="service-text">
                  <h3>SERVİS</h3>
                  <p>Güvenli ulaşım imkanı</p>
                  <span className="service-tag">Hostesli &amp; Planlı Rota</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Subjects */}
      <section className="subjects-section" id="branslar">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">TEMEL BRANŞLARIMIZ</span>
            <h2>Güçlü Kadro, <span className="text-gold">5 Ana Branş</span></h2>
            <p>Herhangi bir branş kartına tıklayarak ders içeriklerimizi ve çalışma modelimizi inceleyebilirsiniz.</p>
          </div>
          <SubjectsStrip />
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid reveal-on-scroll">
            <div className="stat-card"><strong className="counter" data-target="8" data-prefix="1–" data-suffix="">0</strong><span>Sınıf Düzeyi (İlkokul &amp; Ortaokul)</span></div>
            <div className="stat-card"><strong className="counter-static">5,0 <span className="stat-star">★</span></strong><span>33 Google Yorumunun Tamamı 5★</span></div>
            <div className="stat-card"><strong className="counter" data-target="100" data-prefix="%" data-suffix="">0</strong><span>Günlük Ödev &amp; Konu Takibi</span></div>
            <div className="stat-card"><strong className="counter" data-target="7" data-prefix="" data-suffix=" Gün">0</strong><span>Haftanın Her Günü Açık Eğitim</span></div>
          </div>
        </div>
      </section>

      {/* Organic Wave Transition */}
      <div className="section-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 68" preserveAspectRatio="none">
          <path d="M0,44 C320,8 680,68 1060,26 C1240,6 1360,22 1440,34 L1440,68 L0,68 Z" fill="var(--forest-deep)" />
        </svg>
      </div>

      {/* Verified Google Reviews Marquee */}
      <section className="reviews-section" id="yorumlar">
        <div className="container">
          <div className="reviews-head reveal-on-scroll">
            <div>
              <span className="eyebrow eyebrow-gold">GOOGLE DOĞRULANMIŞ YORUMLAR</span>
              <h2>Velilerimiz ve Öğrencilerimiz <span className="text-gold-light">Ne Diyor?</span></h2>
            </div>
            <div className="google-score-box">
              <div className="score-big">5,0</div>
              <div><div className="score-stars">★★★★★</div><small>33 yorumun 33’ü de 5 yıldız</small></div>
            </div>
          </div>
        </div>

        <div className="marquee-wrap" aria-label="Google Veli ve Öğrenci Yorumları">
          <div className="marquee-track">
            {marqueeReviews.map((r, i) => (
              <article key={`${r.name}-${i}`} className="review-card" aria-hidden={i >= 5 ? 'true' : undefined}>
                <div className="review-stars">★★★★★</div>
                <p>{r.text}</p>
                <div className="review-author">
                  <span className="avatar">{r.avatar}</span>
                  <div><strong>{r.name}</strong><small>{r.role}</small></div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="container reviews-cta" style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/basarilarimiz" className="btn btn-cta-gold">Başarılar &amp; Tüm Yorum Sayfamız →</Link>
          <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
            Google’daki Tüm 33 Yorumu Gör →
          </a>
        </div>
      </section>

      <div className="section-wave-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,22 C1120,62 720,4 360,42 C180,60 60,38 0,24 Z" fill="var(--forest-deep)" />
        </svg>
      </div>

      {/* Single Location */}
      <section className="branches-section" id="konum">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">KONUM &amp; ÇALIŞMA SAATLERİ</span>
            <h2>Keçiören Subayevleri’nde <span className="text-gold">Yanınızdayız</span></h2>
            <p>Haftanın 7 günü açığız. Ziyaretiniz veya yol tarifi için haritadan konumumuzu inceleyebilirsiniz.</p>
          </div>
          <BranchCard />
        </div>
      </section>

      <QuotaRibbon
        title="SINIRLI KONTENJANLARDAN"
        subtitle="FAYDALANMAK İÇİN GEÇ KALMAYIN!"
        buttonText="Kontenjan Ayır"
        showMegaphone
      />
    </main>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE, REVIEWS_LIST } from '@/lib/siteData';
import { PageHeroCrest, QuotaRibbon } from '@/components/SharedBlocks';

const FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'lgs', label: 'LGS Süreci' },
  { key: 'ortaokul', label: 'İlkokul & Ortaokul' },
  { key: 'kadro', label: 'Yönetim & Kadro' }
];

export default function BasarilarimizClient() {
  const [filter, setFilter] = useState('all');
  const visibleReviews = filter === 'all'
    ? REVIEWS_LIST
    : REVIEWS_LIST.filter((r) => r.categories.includes(filter));

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text="GOOGLE 5,0 / 5,0 · 33 GERÇEK YORUM" />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>Başarılar &amp; Yorumlar</span></div>
          <h1>Velilerimizin Güveni <span className="text-gold">En Büyük Başarımız</span></h1>
          <p>Keçiören Subayevleri’nde 33 Google değerlendirmesinin tamamından 5 yıldız alan tek adreslerden biri olmanın gururunu yaşıyoruz.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="rating-hero-card reveal-on-scroll">
            <div>
              <span className="eyebrow eyebrow-gold">GOOGLE DOĞRULANMIŞ PUAN</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', margin: '0.5rem 0' }}>
                <span className="rating-big-score">5,0</span>
                <span style={{ color: '#f7e39a', fontSize: '1.4rem', letterSpacing: '0.12em' }}>★★★★★</span>
              </div>
              <p style={{ margin: '0 0 1.2rem', color: 'rgba(244,238,224,0.86)', fontSize: '0.94rem' }}>
                33 veli ve öğrencimizin <strong>33’ü de tam 5 yıldız</strong> verdi. Şeffaf, güvenilir ve çözüm odaklı eğitim anlayışı.
              </p>
              <a href={SITE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cta-gold">
                Google Haritalar’da Tüm Yorumları Gör →
              </a>
            </div>

            <div className="rating-bars">
              {[
                { label: '5 ★', w: '100%', pct: '%100' },
                { label: '4 ★', w: '0%', pct: '%0' },
                { label: '3 ★', w: '0%', pct: '%0' },
                { label: '2 ★', w: '0%', pct: '%0' },
                { label: '1 ★', w: '0%', pct: '%0' }
              ].map((b) => (
                <div key={b.label} className="rating-bar-row">
                  <span>{b.label}</span>
                  <div className="rating-bar-track"><div className="rating-bar-fill" style={{ '--bar-w': b.w }} /></div>
                  <span>{b.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt" id="yorum-duvari">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">GERÇEK DENEYİMLER</span>
            <h2>Veli ve Öğrenci <span className="text-gold">Yorumlarımız</span></h2>
            <p>Kategori seçerek farklı sınıf düzeylerindeki veli ve öğrencilerimizin deneyimlerini okuyabilirsiniz.</p>
          </div>

          <div className="staff-filter-wrap reveal-on-scroll">
            <div className="staff-filter-bar" role="group" aria-label="Yorum filtreleri">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`staff-filter-btn${filter === f.key ? ' is-active' : ''}`}
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reviews-wall-grid reveal-on-scroll" key={filter}>
            {visibleReviews.map((r) => (
              <article key={r.name} className="review-wall-card is-visible">
                <div style={{ color: '#d4a644', fontSize: '1.05rem', letterSpacing: '0.08em' }}>★★★★★</div>
                <p>{r.text}</p>
                <div className="review-wall-meta">
                  <div className="review-author">
                    <span className="avatar">{r.avatar}</span>
                    <div><strong>{r.name}</strong><small>{r.role}</small></div>
                  </div>
                  <span className="staff-tag">{r.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">EĞİTİM FARKIMIZ</span>
            <h2>Neden <span className="text-gold">Altınçınar Butik Sistemi?</span></h2>
          </div>

          <div className="compare-grid reveal-on-scroll">
            <div className="compare-card is-altincinar">
              <span className="modal-badge">ALTINÇINAR EĞİTİM KURUMLARI</span>
              <h3 style={{ margin: '0.35rem 0 0', fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: '#fff' }}>
                Birebir Takipli Butik Eğitim
              </h3>
              <ul className="compare-list">
                <li><span style={{ color: '#f7e39a' }}>✓</span> Az kişilik homojen sınıflarda her öğrenciye aktif söz hakkı</li>
                <li><span style={{ color: '#f7e39a' }}>✓</span> Haftanın 7 günü açık, saat/gün farketmeksizin soru çözüm desteği</li>
                <li><span style={{ color: '#f7e39a' }}>✓</span> Kişiye özel rehberlik desteği ve düzenli veli gelişim raporları</li>
                <li><span style={{ color: '#f7e39a' }}>✓</span> Sağlıklı günlük yemek ve hostesli güvenli servis imkânı</li>
                <li><span style={{ color: '#f7e39a' }}>✓</span> HTS &amp; LGS deneme sonrası anında konu tamamlama etüdü</li>
              </ul>
            </div>

            <div className="compare-card">
              <span className="modal-badge" style={{ background: 'rgba(14,56,36,0.09)', color: 'var(--text-muted)' }}>
                STANDART KALABALIK KURSLAR
              </span>
              <h3 style={{ margin: '0.35rem 0 0', fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--forest-deep)' }}>
                Geleneksel Kalabalık Model
              </h3>
              <ul className="compare-list" style={{ color: 'var(--text-muted)' }}>
                <li><span>–</span> 20–30 kişilik sınıflarda öğrencinin geride kalma riski</li>
                <li><span>–</span> Yalnızca ders saatiyle sınırlı, takipsiz ödev süreci</li>
                <li><span>–</span> Sadece sonuç odaklı karneler, eksik konuların birikmesi</li>
                <li><span>–</span> Yemek ve güvenli servis koordinasyonunun olmaması</li>
                <li><span>–</span> Veli ile düzensiz ve geç kurulan iletişim</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <QuotaRibbon
        title="ALTINÇINAR AİLESİNE KATILIN"
        subtitle={`ÜCRETSİZ TANIŞMA GÖRÜŞMESİ — ${SITE.phoneDisplay}`}
        buttonText="Ön Kayıt Oluştur"
      />
    </main>
  );
}

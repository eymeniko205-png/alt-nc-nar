'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SITE, FAQ_LIST } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';
import { PageHeroCrest, FaqAccordion, QuotaRibbon } from '@/components/SharedBlocks';

const BASE_NOTICE_FILTERS = [
  { key: 'all', label: 'Tümü' },
  { key: 'kayit', label: 'Kayıt & Duyuru' },
  { key: 'deneme', label: 'Deneme & Kamp' },
  { key: 'etkinlik', label: 'Yaz Okulu & Etkinlik' }
];

const NOTICES = [
  {
    id: '2027-kayit',
    category: 'kayit',
    featured: true,
    date: '★ 2027 YENİ DÖNEM',
    title: 'Yeni Yıl & 2. Dönem Kayıtları Başladı',
    desc: '1–8. sınıf İlkokul, Ortaokul ve LGS butik gruplarımızda sınırlı kontenjanlarla 2. dönem kayıtlarımız açıldı. Yemek ve servis dahil programlarımız için bizi arayın.',
    actionType: 'modal',
    actionLabel: 'Kayıt Bilgisi Al'
  },
  {
    id: 'deneme-takvim',
    category: 'deneme',
    featured: false,
    date: '📝 OCAK – HAZİRAN 2027',
    title: 'Türkiye Geneli LGS & HTS Deneme Takvimi',
    desc: 'Hafta sonu düzenli HTS (Haftalık Tarama Sınavı) ve kurumsal LGS denemeleriyle kazanım bazlı karne ve birebir yanlış soru çözüm etütleri uygulanır.',
    actionType: 'link',
    href: '/lgs',
    actionLabel: 'LGS 2027 Sayfasına Git →'
  },
  {
    id: 'somestr',
    category: 'deneme',
    featured: false,
    date: '❄ SÖMESTR KAMPI',
    title: 'Yarıyıl Tatili Konu Tamamlama & Soru Kampı',
    desc: '1. dönem konularının eksiksiz tekrar edildiği, 8. sınıflarda yoğun LGS deneme maratonunun yapıldığı verimli yarıyıl kamp programı.',
    actionType: 'modal',
    preset: '8. Sınıf (LGS)',
    actionLabel: 'Kamp Kontenjanı Sor'
  },
  {
    id: 'yaz-okulu',
    category: 'etkinlik',
    featured: false,
    date: '☀️ YAZ OKULU',
    title: 'Altınçınar Yaz Okulu & Sosyal Atölyeler',
    desc: 'Velilerimizin 3 yıldır kesintisiz tercih ettiği yaz okulumuzda akademik tekrarların yanı sıra kitap okuma, akıl oyunları ve sosyal etkinlikler bir arada.',
    actionType: 'link',
    href: '/hizmetler',
    actionLabel: 'Hizmetlerimizi İncele'
  },
  {
    id: 'saatler',
    category: 'kayit',
    featured: false,
    date: '⏰ 7 GÜN AÇIK',
    title: 'Keçiören Subayevleri Çalışma Saatlerimiz',
    desc: 'Pazartesi–Cuma 09:00–19:30, Cumartesi 10:00–17:00, Pazar 10:00–17:30 saatleri arasında yüz yüze görüşme ve eğitim desteği sunuyoruz.',
    actionType: 'link',
    href: '/iletisim',
    actionLabel: 'Harita & Yol Tarifi'
  }
];

function mapCategoryKey(cat) {
  const c = String(cat || '').toLowerCase();
  if (c.includes('deneme') || c.includes('kamp')) return 'deneme';
  if (c.includes('kayıt') || c.includes('kayit')) return 'kayit';
  return 'etkinlik';
}

export default function DuyurularClient() {
  const { openRegisterModal } = useSite();
  const [filter, setFilter] = useState('all');
  const [liveNotices, setLiveNotices] = useState([]);

  useEffect(() => {
    fetch('/api/admin/announcements', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((data) => {
        if (!Array.isArray(data?.items)) return;
        const mapped = data.items.map((a) => ({
          id: a.id,
          category: mapCategoryKey(a.category),
          featured: true,
          date: `${a.category || 'DUYURU'} · ${a.dateLabel || ''}`.trim(),
          title: a.title,
          desc: a.summary,
          actionType: 'modal',
          actionLabel: 'Bilgi & Kayıt Al'
        }));
        setLiveNotices(mapped);
      })
      .catch(() => {});
  }, []);

  const allNotices = [...liveNotices, ...NOTICES];
  const visible = filter === 'all' ? allNotices : allNotices.filter((n) => n.category === filter);

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text="GÜNCEL DUYURULAR & AKADEMİK TAKVİM" />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>Duyurular &amp; SSS</span></div>
          <h1>Duyurular, Takvim ve <span className="text-gold">Merak Edilenler</span></h1>
          <p>2027 Yeni Yıl kayıt dönemi, HTS &amp; LGS deneme takvimi, sömestr kampı, yaz okulu ve velilerimizin en sık sorduğu sorular.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="staff-filter-wrap reveal-on-scroll">
            <div className="staff-filter-bar" role="group" aria-label="Duyuru filtreleri">
              {BASE_NOTICE_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`staff-filter-btn${filter === f.key ? ' is-active' : ''}`}
                  aria-pressed={filter === f.key}
                  onClick={() => setFilter(f.key)}
                >
                  {f.key === 'all' ? `${f.label} (${allNotices.length})` : f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="notice-grid reveal-on-scroll" key={filter}>
            {visible.map((n) => (
              <article key={n.id} className={`notice-card${n.featured ? ' is-featured' : ''} is-visible`}>
                <span className="notice-date">{n.date}</span>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
                {n.actionType === 'modal' && (
                  <button
                    type="button"
                    className={`btn ${n.featured ? 'btn-cta-gold' : 'btn-cta-outline'}`}
                    onClick={() => openRegisterModal(n.preset || '')}
                  >
                    {n.actionLabel}
                  </button>
                )}
                {n.actionType === 'tel' && (
                  <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline">{n.actionLabel}</a>
                )}
                {n.actionType === 'link' && (
                  <Link href={n.href} className="btn btn-cta-outline">{n.actionLabel}</Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt" id="sss">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">VELİ REHBERİ</span>
            <h2>Sıkça Sorulan <span className="text-gold">Sorular</span></h2>
            <p>Aklınıza takılan başka bir konu olursa <strong>{SITE.phoneDisplay}</strong> numaramızdan veya sol alttaki <strong>Altınçınar AI</strong> asistanımızdan anında öğrenebilirsiniz.</p>
          </div>
          <FaqAccordion items={FAQ_LIST} />
        </div>
      </section>

      <QuotaRibbon
        title="KONTENJAN VE KAYIT BİLGİSİ İÇİN"
        subtitle={`BİZİ HEMEN ARAYIN — ${SITE.phoneDisplay}`}
        buttonText="Ön Kayıt Talebi"
      />
    </main>
  );
}

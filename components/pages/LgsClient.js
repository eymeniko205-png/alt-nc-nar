'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';
import { PageHeroCrest, QuotaRibbon } from '@/components/SharedBlocks';

export default function LgsClient() {
  const { openRegisterModal } = useSite();
  const [countdown, setCountdown] = useState({ d: '--', h: '--', m: '--', s: '--' });

  useEffect(() => {
    const target = new Date('2027-06-06T09:30:00+03:00').getTime();
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setCountdown({ d: '00', h: '00', m: '00', s: '00' });
        return;
      }
      setCountdown({
        d: String(Math.floor(diff / 86400000)),
        h: pad(Math.floor((diff % 86400000) / 3600000)),
        m: pad(Math.floor((diff % 3600000) / 60000)),
        s: pad(Math.floor((diff % 60000) / 1000))
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text="ALTINÇINAR LGS 2027 AKADEMİSİ · KEÇİÖREN" />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>LGS 2027 Hazırlık</span></div>
          <h1>Hayallerindeki Lise İçin <span className="text-gold">Planlı LGS Maratonu</span></h1>
          <p>Alanında uzman eğitim ekibimiz, birebir rehberlik ve çalışma takibi desteğimizle 8. sınıfta düzenli deneme, birebir soru analizi ve kalıcı net artışı.</p>
        </div>
      </section>

      {/* LGS 2027 Countdown */}
      <section className="page-section">
        <div className="container">
          <div className="lgs-countdown-bar reveal-on-scroll">
            <div>
              <span className="eyebrow eyebrow-gold">LGS 2027 HEDEFE GERİ SAYIM</span>
              <h2>Her Günü <span className="text-gold-light">Verimli Değerlendir</span></h2>
              <p>Düzenli deneme takvimi, konu tamamlama ve hafta sonu LGS kamplarıyla sınava tam hazır.</p>
            </div>
            <div className="lgs-cd-grid">
              <div className="lgs-cd-box"><strong>{countdown.d}</strong><span>Gün</span></div>
              <div className="lgs-cd-box"><strong>{countdown.h}</strong><span>Saat</span></div>
              <div className="lgs-cd-box"><strong>{countdown.m}</strong><span>Dakika</span></div>
              <div className="lgs-cd-box"><strong>{countdown.s}</strong><span>Saniye</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Phase LGS Roadmap */}
      <section className="page-section page-section-alt">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">LGS YOL HARİTASI</span>
            <h2>4 Aşamada <span className="text-gold">Sınav Başarısı</span></h2>
          </div>
          <div className="journey-track reveal-on-scroll">
            <div className="journey-line"><div className="journey-fill" /></div>
            <div className="journey-step"><span className="step-num">01</span><h3>Konu Temeli</h3><p>Tüm 8. sınıf kazanımlarının eksiksiz anlatımı ve günlük tekrar.</p></div>
            <div className="journey-step"><span className="step-num">02</span><h3>Yeni Nesil Soru</h3><p>Paragraf, sözel mantık ve beceri temelli matematik/fen kampları.</p></div>
            <div className="journey-step"><span className="step-num">03</span><h3>Seri Denemeler</h3><p>Haftalık HTS ve Türkiye geneli LGS denemeleriyle yanlış analizi.</p></div>
            <div className="journey-step"><span className="step-num">04</span><h3>Final &amp; Koçluk</h3><p>Birebir rehberlik desteğiyle sınav kaygısı yönetimi, zaman stratejisi ve tam tekrar.</p></div>
          </div>
        </div>
      </section>

      {/* LGS Pillars */}
      <section className="page-section">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">NEDEN ALTINÇINAR LGS?</span>
            <h2>Fark Yaratan <span className="text-gold">3 Güçlü Destek</span></h2>
          </div>
          <div className="service-grid reveal-on-scroll">
            <article className="service-detail-card"><span className="sdc-icon">📊</span><h3>Yanlış Soru Analizi</h3><p>Her deneme sonrası yanlış ve boş bırakılan sorular tek tek incelenir, öğrencinin eksik kazanımı o hafta kapatılır.</p></article>
            <article className="service-detail-card"><span className="sdc-icon">🧭</span><h3>Birebir Rehberlik &amp; Takip</h3><p>Haftalık soru hedefi, motivasyon görüşmeleri ve düzenli veli bilgilendirmesiyle öğrenci asla yalnız bırakılmaz.</p></article>
            <article className="service-detail-card"><span className="sdc-icon">🔥</span><h3>Hafta Sonu LGS Kampı</h3><p>Sömestr ve bahar döneminde yoğun deneme maratonu, etüt saatleri ve branş bazlı genel tekrarlarla net sıçraması.</p></article>
          </div>
        </div>
      </section>

      <QuotaRibbon
        title="8. SINIF LGS GRUBUNDA YERİNİZİ AYIRIN"
        subtitle={`ÜCRETSİZ SEVİYE GÖRÜŞMESİ — ${SITE.phoneDisplay}`}
        buttonText="LGS Ön Kayıt"
        presetGrade="8. Sınıf (LGS)"
      />
    </main>
  );
}

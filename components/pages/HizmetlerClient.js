'use client';

import Link from 'next/link';
import { SITE } from '@/lib/siteData';
import { PageHeroCrest, QuotaRibbon } from '@/components/SharedBlocks';

const SERVICES = [
  { icon: '📝', title: 'HTS & LGS Deneme Sınavları', desc: 'Düzenli hafta sonu tarama ve Türkiye geneli denemelerle öğrencimizin seviyesini somut verilerle ölçüyoruz.', items: ['Konu bazlı detaylı eksik raporu', 'Yanlış soru çözüm etütleri', 'Veli ile düzenli karne paylaşımı'] },
  { icon: '📚', title: 'Birebir Ödev Yaptırma & Etüt', desc: 'Okul ödevleri uzman öğretmen eşliğinde eksiksiz tamamlanır, anlaşılmayan yerler anında pekiştirilir.', items: ['Günlük disiplinli çalışma alışkanlığı', 'Evde aile içi ödev stresine son', 'Tüm derslerde kontrollü takip'] },
  { icon: '🎯', title: 'Konu Tamamlama & Eksik Analizi', desc: 'Okul müfredatında geride kalınan her konu, küçük grup veya birebir etütle zamanında kapatılır.', items: ['Kişiye özel haftalık tekrar planı', 'Yazılı öncesi yoğun hazırlık', 'Kalıcı öğrenme odaklı anlatım'] },
  { icon: '👨‍🏫', title: 'Birebir Özel Ders', desc: 'İhtiyaç duyulan branşta öğrencimizin öğrenme hızına tamamen uyarlanmış birebir ders programı.', items: ['Esnek gün ve saat planlaması', 'Matematik, Türkçe, Fen, İngilizce', 'Hızlı net ve özgüven artışı'] },
  { icon: '👥', title: 'Butik Sınıf Grupları', desc: 'Az kişilik, homojen gruplarda her öğrencinin tahtaya kalkıp aktif katılım sağladığı verimli sınıflar.', items: ['Öğrenci başına yüksek ilgi', 'Sakin ve odaklı sınıf ortamı', 'Akran motivasyonu ile başarı'] },
  { icon: '☀️', title: 'Yaz Okulu & Sosyal Etkinlikler', desc: 'Sadece akademik değil; kitap okuma, sinema ve sosyal etkinliklerle öğrencinin gelişimini destekliyoruz.', items: ['Yaz dönemi tekrar ve kamp', 'Eğlenceli atölye ve etkinlikler', 'Okul dönemine hazır başlangıç'] }
];

export default function HizmetlerClient() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text="ETÜT · ÖDEV · ÖZEL DERS · YEMEK · SERVİS" />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>Hizmetlerimiz</span></div>
          <h1>Öğrencimizin Her İhtiyacı İçin <span className="text-gold">Bütüncül Hizmet</span></h1>
          <p>Keçiören Subayevleri’nde sadece ders anlatmıyor; güvenli ulaşım, dengeli beslenme, ödev disiplini ve düzenli sınav takibiyle velilerimizin yükünü hafifletiyoruz.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="service-grid reveal-on-scroll">
            {SERVICES.map((s) => (
              <article key={s.title} className="service-detail-card">
                <span className="sdc-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="sdc-list">
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">YEMEK, SERVİS &amp; GÜVENLİK</span>
            <h2>Ailenizin İçi <span className="text-gold">Hep Rahat</span></h2>
          </div>
          <div className="services-stage services-stage-clean">
            <div className="services-card reveal-on-scroll">
              <div className="service-box">
                <div className="service-icon-ring">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5"><path d="M14 11v12M11 11v7a3 3 0 0 0 6 0v-7M14 23v14" /><circle cx="25" cy="24" r="8" /><path d="M35 11v26M35 11c3 2 4 6 4 10h-4" /></svg>
                </div>
                <div className="service-text"><h3>YEMEK</h3><p>Sağlıklı, hijyenik ve dengeli günlük menü hizmeti</p><span className="service-tag">Günlük Taze</span></div>
              </div>
              <div className="service-divider" />
              <div className="service-box">
                <div className="service-icon-ring bus-anim">
                  <svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="white" strokeWidth="2.5"><rect x="10" y="10" width="28" height="24" rx="5" /><line x1="10" y1="22" x2="38" y2="22" /><circle cx="16.5" cy="28" r="2" fill="white" stroke="none" /><circle cx="31.5" cy="28" r="2" fill="white" stroke="none" /><path d="M14 34v3M34 34v3" /></svg>
                </div>
                <div className="service-text"><h3>SERVİS</h3><p>Güvenli, hostesli ve planlı ulaşım imkanı</p><span className="service-tag">Güvenli Rota</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section">
        <div className="container">
          <div className="section-head reveal-on-scroll"><span className="eyebrow">GÜNLÜK AKIŞ</span><h2>Altınçınar’da <span className="text-gold">Bir Günümüz</span></h2></div>
          <div className="journey-track reveal-on-scroll">
            <div className="journey-line"><div className="journey-fill" /></div>
            <div className="journey-step"><span className="step-num">01</span><h3>Karşılama &amp; Yemek</h3><p>Okul çıkışı güvenli servisle varış ve dengeli sıcak öğün molası.</p></div>
            <div className="journey-step"><span className="step-num">02</span><h3>Ödev &amp; Etüt</h3><p>Öğretmen kontrolünde günlük ödevlerin eksiksiz tamamlanması.</p></div>
            <div className="journey-step"><span className="step-num">03</span><h3>HTS &amp; Deneme</h3><p>Haftalık test, LGS denemesi ve konu eksiklerinin çözümü.</p></div>
            <div className="journey-step"><span className="step-num">04</span><h3>Veli Raporu</h3><p>Gelişim grafikleri ve birebir rehberlikle ailenin bilgilendirilmesi.</p></div>
          </div>
        </div>
      </section>

      <QuotaRibbon
        title="ÖĞRENCİNİZ İÇİN EN UYGUN PROGRAMI SEÇELİM"
        subtitle={`BİLGİ & ÖN KAYIT — ${SITE.phoneDisplay}`}
        buttonText="Hemen Başvur"
      />

      <QuotaRibbon
        title="YEMEK, SERVİS VE ETÜT BİLGİSİ"
        subtitle={`DETAYLAR İÇİN ARAYIN — ${SITE.phoneDisplay}`}
        buttonText="Ön Kayıt & Bilgi"
      />
    </main>
  );
}

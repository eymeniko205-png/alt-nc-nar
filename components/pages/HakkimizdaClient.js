'use client';

import Link from 'next/link';
import { SITE } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';
import { PageHeroCrest } from '@/components/SharedBlocks';

const GALLERY_ITEMS = [
  { src: '/assets/dershane-cephe.jpg', alt: 'Altınçınar Eğitim Kurumları dış cephe ve MEB tabelası', title: 'Keçiören Subayevleri Binamız', sub: SITE.address, contain: false },
  { src: '/assets/altincinar-logo.png', alt: 'Altınçınar Eğitim Kurumları resmi şeffaf logosu', title: 'Resmi Kurumsal Mührümüz', sub: 'Altınçınar Eğitim Kurumları', contain: true }
];

export default function HakkimizdaClient() {
  const { openRegisterModal, openLightbox } = useSite();

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text="ALTINÇINAR EĞİTİM KURUMLARI · KEÇİÖREN" />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>Hakkımızda &amp; Galeri</span></div>
          <h1>Eğitimle <span className="text-gold">Güçlü Yarınlara...</span></h1>
          <p>MEB onaylı {SITE.officialName} olarak, Keçiören’de öğrencilerimize sevgi, disiplin ve birebir ilgiyle yol arkadaşlığı yapıyoruz.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="campus-grid">
            <div className="campus-visual reveal-left">
              <div className="campus-frame">
                <img
                  src="/assets/dershane-cephe.jpg"
                  alt="Altınçınar Eğitim Kurumları Keçiören Subayevleri gerçek bina cephesi"
                  className="campus-img"
                  style={{ aspectRatio: '4/4.1' }}
                />
                <div className="campus-float-badge">
                  <span className="float-stars">★★★★★</span>
                  <div><strong>5,0 / 5 Google Puanı</strong><small>33 yorumun tamamı 5 yıldız</small></div>
                </div>
              </div>
            </div>

            <div className="campus-copy reveal-right">
              <span className="eyebrow">BİZ KİMİZ?</span>
              <h2>Keçiören’de Güvenilir <span className="text-gold">Eğitim Anlayışı</span></h2>
              <p className="campus-lead">Amacımız yalnızca sınav kazandırmak değil; öğrencinin çalışma disiplinini, okuma sevgisini ve özgüvenini kalıcı biçimde güçlendirmektir.</p>
              <p className="campus-lead">İlkokul (1–4. sınıf) öğrencilerine güvenli etüt ve ödev alışkanlığı kazandırırken, Ortaokul (5–8. sınıf) ve LGS gruplarımızda düzenli deneme analizi, konu tamamlama ve hafta sonu kamplarıyla zirveyi hedefliyoruz.</p>
              <div className="hero-cta-row">
                <button type="button" className="btn btn-cta-gold" onClick={() => openRegisterModal('')}>Görüşme Randevusu Al</button>
                <Link href="/iletisim" className="btn btn-cta-outline">Bizi Ziyaret Edin</Link>
                <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline">{SITE.phoneDisplay}</a>
              </div>
            </div>
          </div>

          <div className="about-values reveal-on-scroll">
            <div className="value-card"><strong>🌱 Bireysel İlgi</strong><p>Her öğrencinin öğrenme hızı farklıdır. Az kişilik butik gruplarda kimse geride kalmaz.</p></div>
            <div className="value-card"><strong>🛡️ Güven &amp; Şeffaflık</strong><p>MEB standartlarında güvenli bina, engelsiz giriş, otopark ve düzenli veli iletişimi.</p></div>
            <div className="value-card"><strong>🏆 Ölçülebilir Başarı</strong><p>HTS sınavları ve LGS denemeleriyle gelişimi sayılarla ve net artışıyla takip ediyoruz.</p></div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <span className="eyebrow">GALERİ</span>
            <h2>Kurumumuzdan <span className="text-gold">Kareler</span></h2>
            <p>Keçiören Subayevleri binamız, eğitim materyallerimiz ve kurumsal kimliğimiz (büyütmek için tıklayın).</p>
          </div>
          <div className="gallery-grid gallery-grid-two reveal-on-scroll">
            {GALLERY_ITEMS.map((g) => (
              <figure
                key={g.title}
                className={`gallery-card${g.contain ? ' is-contain' : ''}`}
                style={{ margin: 0 }}
                onClick={() => openLightbox(g)}
              >
                <img src={g.src} alt={g.alt} />
                <figcaption className="gallery-caption">
                  <strong>{g.title}</strong>
                  <small>{g.sub}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid reveal-on-scroll">
            <div className="stat-card"><strong className="counter" data-target="8" data-prefix="1–">0</strong><span>Sınıf Düzeyi</span></div>
            <div className="stat-card"><strong className="counter-static">5,0 <span className="stat-star">★</span></strong><span>33/33 Google Yorumu</span></div>
            <div className="stat-card"><strong className="counter" data-target="100" data-prefix="%">0</strong><span>Birebir Ödev Takibi</span></div>
            <div className="stat-card"><strong className="counter" data-target="7" data-suffix=" Gün">0</strong><span>Açık Eğitim Desteği</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}

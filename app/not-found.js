import Link from 'next/link';
import { SITE } from '@/lib/siteData';

export default function NotFound() {
  return (
    <main className="notfound-wrap">
      <div className="notfound-card">
        <img src="/assets/altincinar-logo.png" alt="Altınçınar Eğitim Kurumları" />
        <span className="modal-badge">SAYFA BULUNAMADI · 404</span>
        <h1 style={{ margin: '0.35rem 0 0.65rem', fontFamily: 'var(--font-display)', color: 'var(--forest-deep)', fontSize: '1.9rem' }}>
          Aradığınız Sayfa Taşınmış Olabilir
        </h1>
        <p style={{ margin: '0 0 1.4rem', color: 'var(--text-muted)' }}>
          Ana sayfaya dönerek 1–8. sınıf programlarımızı, LGS 2027 sayfamızı ve hizmetlerimizi inceleyebilir ya da bize <strong>{SITE.phoneDisplay}</strong> numaramızdan ulaşabilirsiniz.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-cta-gold">Ana Sayfaya Dön</Link>
          <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline">Ara: {SITE.phoneDisplay}</a>
        </div>
      </div>
    </main>
  );
}

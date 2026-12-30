'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE, FAQ_LIST } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';
import { PageHeroCrest, BranchCard, FaqAccordion } from '@/components/SharedBlocks';

export default function IletisimClient() {
  const { launchConfetti, showToast } = useSite();
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState('');
  const [note, setNote] = useState('');
  const [extras, setExtras] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!parentName.trim() || !phone.trim() || !grade) {
      showToast('Lütfen veli adı, telefon ve sınıf alanlarını doldurun.');
      return;
    }
    setSubmitting(true);
    let trackingId = '';
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parentName: parentName.trim(),
          phone: phone.trim(),
          grade,
          note: note.trim(),
          extras
        })
      });
      if (res.ok) {
        const saved = await res.json();
        trackingId = saved.id || '';
      }
    } catch {
      // fallback to WhatsApp
    } finally {
      setSubmitting(false);
    }

    const extrasLabel = extras ? 'Yemek ve Servis bilgisi dahil' : 'Sadece eğitim';
    const waText = encodeURIComponent(
      `Merhaba Altınçınar Eğitim Kurumları,${trackingId ? `\nTakip No: ${trackingId}` : ''}\nVeli: ${parentName.trim()}\nTel: ${phone.trim()}\nSınıf: ${grade}\nŞube: ${SITE.branch}\nNot: ${extrasLabel}${note.trim() ? ' · ' + note.trim() : ''}`
    );
    setSubmitted({
      msg: `Teşekkürler ${parentName.trim()}!${trackingId ? ` (Takip No: ${trackingId})` : ''} Keçiören Subayevleri şubemiz için ${grade} ön kayıt talebiniz alındı. İsterseniz tek tıkla WhatsApp üzerinden ${SITE.phoneDisplay} numaramıza iletebilirsiniz.`,
      waUrl: `https://wa.me/${SITE.whatsapp}?text=${waText}`
    });
    launchConfetti();
    showToast(`Ön kayıt talebiniz oluşturuldu (${SITE.phoneDisplay})`);
    setParentName('');
    setPhone('');
    setGrade('');
    setNote('');
    setExtras(true);
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <PageHeroCrest text={`KEÇİÖREN SUBAYEVLERİ · ${SITE.phoneDisplay}`} />
          <div className="breadcrumb"><Link href="/">Ana Sayfa</Link> <span>/</span> <span>İletişim</span></div>
          <h1>Bize <span className="text-gold">Ulaşın</span></h1>
          <p>{SITE.address} adresimizde haftanın 7 günü yanınızdayız.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <BranchCard style={{ marginBottom: '2.4rem' }} />

          <div className="contact-page-grid">
            <div className="inline-form-card reveal-left">
              <span className="modal-badge">ÖN KAYIT FORMU</span>
              <h2>Hemen Bilgi &amp; Kontenjan Alın</h2>
              <p>
                Formu doldurduktan sonra kaydınız sisteme alınır ve tek tıkla <strong>WhatsApp</strong> üzerinden <strong>{SITE.phoneDisplay}</strong> numaramıza iletebilirsiniz.
              </p>

              {!submitted ? (
                <form className="register-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <label className="field">
                      <span>Veli Adı Soyadı</span>
                      <input type="text" value={parentName} onChange={(e) => setParentName(e.target.value)} placeholder="Örn: Ayşe Yılmaz" required />
                    </label>
                    <label className="field">
                      <span>Telefon Numarası</span>
                      <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05XX XXX XX XX" required />
                    </label>
                  </div>
                  <label className="field">
                    <span>Öğrenci Sınıfı</span>
                    <select value={grade} onChange={(e) => setGrade(e.target.value)} required>
                      <option value="">Seçiniz...</option>
                      <option value="1. Sınıf">1. Sınıf (İlkokul)</option>
                      <option value="2. Sınıf">2. Sınıf (İlkokul)</option>
                      <option value="3. Sınıf">3. Sınıf (İlkokul)</option>
                      <option value="4. Sınıf">4. Sınıf (İlkokul)</option>
                      <option value="5. Sınıf">5. Sınıf (Ortaokul)</option>
                      <option value="6. Sınıf">6. Sınıf (Ortaokul)</option>
                      <option value="7. Sınıf">7. Sınıf (Ortaokul)</option>
                      <option value="8. Sınıf (LGS)">8. Sınıf (LGS Hazırlık)</option>
                      <option value="Özel Ders">Birebir Özel Ders</option>
                      <option value="Butik Grup">Butik Grup Programı</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Kısa Notunuz (Opsiyonel)</span>
                    <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Örn: LGS deneme ve yemek bilgisi" />
                  </label>
                  <label className="field checkbox-field">
                    <input type="checkbox" checked={extras} onChange={(e) => setExtras(e.target.checked)} />
                    <span>Yemek ve servis hizmeti hakkında bilgi almak istiyorum.</span>
                  </label>
                  <button type="submit" className="btn btn-cta-gold w-full" disabled={submitting}>
                    {submitting ? 'Gönderiliyor...' : 'Ön Kayıt Talebi Oluştur'}
                  </button>
                </form>
              ) : (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h3>Talebiniz Hazır!</h3>
                  <p>{submitted.msg}</p>
                  <div className="success-actions">
                    <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline">Hemen Ara</a>
                    <a href={submitted.waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cta-dark">WhatsApp ile Gönder</a>
                  </div>
                </div>
              )}
            </div>

            <div className="reveal-right">
              <h2 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--forest-deep)' }}>
                Sıkça Sorulan <span className="text-gold">Sorular</span>
              </h2>
              <FaqAccordion items={FAQ_LIST.slice(0, 4)} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

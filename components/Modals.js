'use client';

import { useState, useEffect } from 'react';
import { SITE, SUBJECT_DATA } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';

export default function Modals() {
  const {
    registerModal,
    closeRegisterModal,
    openRegisterModal,
    subjectKey,
    closeSubjectModal,
    lightbox,
    closeLightbox,
    toastMsg,
    toastVisible,
    launchConfetti,
    showToast
  } = useSite();

  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState('');
  const [extras, setExtras] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (registerModal.open) {
      setSubmitted(null);
      if (registerModal.presetGrade) setGrade(registerModal.presetGrade);
    }
  }, [registerModal.open, registerModal.presetGrade]);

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
          extras
        })
      });
      if (res.ok) {
        const data = await res.json();
        trackingId = data.id || '';
      }
    } catch {
      // WhatsApp fallback still works
    } finally {
      setSubmitting(false);
    }

    const extrasLabel = extras ? 'Yemek ve Servis bilgisi dahil' : 'Sadece eğitim';
    const waText = encodeURIComponent(
      `Merhaba Altınçınar Eğitim Kurumları,${trackingId ? `\nTakip No: ${trackingId}` : ''}\nVeli: ${parentName.trim()}\nTel: ${phone.trim()}\nSınıf: ${grade}\nŞube: ${SITE.branch}\nNot: ${extrasLabel}`
    );
    setSubmitted({
      msg: `Teşekkürler ${parentName.trim()}!${trackingId ? ` (Takip No: ${trackingId})` : ''} Keçiören Subayevleri şubemiz için ${grade} ön kayıt talebiniz alındı. Dilerseniz tek tıkla WhatsApp üzerinden ${SITE.phoneDisplay} numaramıza da iletebilirsiniz.`,
      waUrl: `https://wa.me/${SITE.whatsapp}?text=${waText}`
    });
    launchConfetti();
    showToast(`Ön kayıt talebiniz oluşturuldu (${SITE.phoneDisplay})`);
    setParentName('');
    setPhone('');
    setGrade('');
    setExtras(true);
  };

  const subjectInfo = subjectKey ? SUBJECT_DATA[subjectKey] : null;

  return (
    <>
      {/* Subject Detail Modal */}
      <div
        className={`modal-backdrop${subjectInfo ? ' is-open' : ''}`}
        id="subjectModal"
        aria-hidden={!subjectInfo}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) closeSubjectModal(); }}
      >
        <div className="modal-card">
          <button type="button" className="modal-close" aria-label="Kapat" onClick={closeSubjectModal}>×</button>
          {subjectInfo && (
            <div>
              <div className="subject-modal-head">
                <span className={`subject-icon ${subjectInfo.color}`} style={{ width: '56px', height: '56px', color: '#fff', fontSize: '1.3rem' }}>★</span>
                <div>
                  <span className="modal-badge" style={{ marginBottom: '0.2rem' }}>1–8. SINIF BRANŞ DETAYI · {subjectInfo.teacher}</span>
                  <h2 style={{ margin: 0 }}>{subjectInfo.title}</h2>
                </div>
              </div>
              <p className="modal-sub">{subjectInfo.summary}</p>
              <ul className="subject-modal-list">
                {subjectInfo.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <button
                type="button"
                className="btn btn-cta-gold w-full"
                onClick={() => { closeSubjectModal(); openRegisterModal(''); }}
              >
                Bu Branş İçin Bilgi Al
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pre-Registration Modal */}
      <div
        className={`modal-backdrop${registerModal.open ? ' is-open' : ''}`}
        id="registerModal"
        aria-hidden={!registerModal.open}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) closeRegisterModal(); }}
      >
        <div className="modal-card">
          <button type="button" className="modal-close" aria-label="Kapat" onClick={closeRegisterModal}>×</button>
          <div className="modal-badge">ALTINÇINAR ÖN KAYIT · KEÇİÖREN</div>
          <h2>Kontenjanınız İçin Formu Doldurun</h2>
          <p className="modal-sub">
            Sınırlı kontenjanlarımız için sizi en kısa sürede <strong>{SITE.phoneDisplay}</strong> numaramızdan arayalım.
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
              <label className="field checkbox-field">
                <input type="checkbox" checked={extras} onChange={(e) => setExtras(e.target.checked)} />
                <span>Yemek ve servis hizmeti hakkında da bilgi istiyorum.</span>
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
                <a href={`tel:${SITE.phoneTel}`} className="btn btn-cta-outline">Hemen Ara: {SITE.phoneDisplay}</a>
                <a href={submitted.waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cta-dark">WhatsApp ile Gönder</a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Gallery Lightbox */}
      <div
        className={`lightbox-backdrop${lightbox ? ' is-open' : ''}`}
        aria-hidden={!lightbox}
        onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}
      >
        {lightbox && (
          <figure className="lightbox-figure">
            <img src={lightbox.src} alt={lightbox.alt || lightbox.title} />
            <figcaption className="lightbox-caption">
              <div>
                <strong>{lightbox.title}</strong>
                <div style={{ fontSize: '0.85rem', opacity: 0.75 }}>{lightbox.sub}</div>
              </div>
              <button type="button" className="lightbox-close" aria-label="Kapat" onClick={closeLightbox}>×</button>
            </figcaption>
          </figure>
        )}
      </div>

      {/* Toast */}
      <div className={`toast${toastVisible ? ' is-visible' : ''}`} id="toast" role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}

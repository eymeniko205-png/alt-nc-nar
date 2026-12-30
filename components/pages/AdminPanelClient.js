'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/siteData';

const STATUS_OPTIONS = ['Yeni', 'Arandı', 'Görüşmeye Geldi', 'Kayıt Tamam', 'İptal'];

const STATUS_CLASS = {
  'Yeni': 'st-new',
  'Arandı': 'st-called',
  'Görüşmeye Geldi': 'st-visited',
  'Kayıt Tamam': 'st-done',
  'İptal': 'st-cancel'
};

function cleanPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.startsWith('90') && digits.length >= 12) return digits;
  if (digits.startsWith('0') && digits.length === 11) return `9${digits}`;
  if (digits.length === 10) return `90${digits}`;
  return digits;
}

export default function AdminPanelClient() {
  const [authState, setAuthState] = useState('checking'); // checking | locked | open
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const [tab, setTab] = useState('overview'); // overview | registrations | announcements | system
  const [items, setItems] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [health, setHealth] = useState(null);
  const [dataBusy, setDataBusy] = useState(false);
  const [toast, setToast] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tümü');
  const [gradeFilter, setGradeFilter] = useState('Tümü');
  const [noteDrafts, setNoteDrafts] = useState({});

  const [annForm, setAnnForm] = useState({
    title: '',
    category: 'Duyuru',
    dateLabel: '',
    summary: ''
  });
  const [annBusy, setAnnBusy] = useState(false);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? '' : prev)), 2800);
  }, []);

  const loadAll = useCallback(async () => {
    setDataBusy(true);
    try {
      const [regRes, annRes, healthRes] = await Promise.all([
        fetch('/api/admin/registrations', { cache: 'no-store' }),
        fetch('/api/admin/announcements', { cache: 'no-store' }),
        fetch('/api/health', { cache: 'no-store' })
      ]);
      if (regRes.status === 401) {
        setAuthState('locked');
        return;
      }
      const regData = await regRes.json().catch(() => ({}));
      const annData = await annRes.json().catch(() => ({}));
      const healthData = await healthRes.json().catch(() => ({}));
      const regItems = Array.isArray(regData.items) ? regData.items : [];
      setItems(regItems);
      setAnnouncements(Array.isArray(annData.items) ? annData.items : []);
      setHealth(healthData);
      const drafts = {};
      regItems.forEach((x) => { drafts[x.id] = x.adminNote || ''; });
      setNoteDrafts(drafts);
    } catch {
      notify('Veriler yüklenirken bağlantı hatası oluştu.');
    } finally {
      setDataBusy(false);
    }
  }, [notify]);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/session', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        if (d?.authenticated) {
          setAuthState('open');
          loadAll();
        } else {
          setAuthState('locked');
        }
      })
      .catch(() => { if (active) setAuthState('locked'); });
    return () => { active = false; };
  }, [loadAll]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password.trim() || loginBusy) return;
    setLoginBusy(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoginError(data?.error || 'Şifre hatalı.');
        return;
      }
      setPassword('');
      setAuthState('open');
      await loadAll();
      notify('Yönetici paneline hoş geldiniz.');
    } catch {
      setLoginError('Sunucuya ulaşılamadı. Lütfen tekrar deneyin.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setItems([]);
    setAuthState('locked');
    notify('Güvenli çıkış yapıldı.');
  };

  const updateRegistration = async (id, patch) => {
    try {
      const res = await fetch('/api/admin/registrations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...patch })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        notify(data?.error || 'Güncelleme başarısız.');
        return;
      }
      setItems((prev) => prev.map((x) => (x.id === id ? { ...x, ...data.item } : x)));
      notify('Kayıt güncellendi.');
    } catch {
      notify('Bağlantı hatası.');
    }
  };

  const deleteRegistration = async (id, parentName) => {
    if (!window.confirm(`${parentName} adlı kaydı silmek istediğinize emin misiniz?`)) return;
    try {
      const res = await fetch(`/api/admin/registrations?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) {
        notify('Silme işlemi başarısız.');
        return;
      }
      setItems((prev) => prev.filter((x) => x.id !== id));
      notify('Kayıt silindi.');
    } catch {
      notify('Bağlantı hatası.');
    }
  };

  const addAnnouncement = async (e) => {
    e.preventDefault();
    if (!annForm.title.trim() || !annForm.summary.trim() || annBusy) return;
    setAnnBusy(true);
    try {
      const res = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(annForm)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        notify(data?.error || 'Duyuru eklenemedi.');
        return;
      }
      setAnnouncements((prev) => [data.item, ...prev]);
      setAnnForm({ title: '', category: 'Duyuru', dateLabel: '', summary: '' });
      notify('Yeni duyuru yayınlandı.');
    } catch {
      notify('Bağlantı hatası.');
    } finally {
      setAnnBusy(false);
    }
  };

  const deleteAnnouncement = async (id) => {
    if (!window.confirm('Bu duyuruyu kaldırmak istediğinize emin misiniz?')) return;
    const res = await fetch(`/api/admin/announcements?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      setAnnouncements((prev) => prev.filter((x) => x.id !== id));
      notify('Duyuru kaldırıldı.');
    }
  };

  const stats = useMemo(() => {
    const total = items.length;
    const count = (st) => items.filter((x) => (x.status || 'Yeni') === st).length;
    const gradeMap = {};
    items.forEach((x) => {
      const g = x.grade || 'Belirtilmedi';
      gradeMap[g] = (gradeMap[g] || 0) + 1;
    });
    const gradeBars = Object.entries(gradeMap).sort((a, b) => b[1] - a[1]);
    return {
      total,
      yeni: count('Yeni'),
      arandi: count('Arandı'),
      gorusme: count('Görüşmeye Geldi'),
      tamam: count('Kayıt Tamam'),
      yemekServis: items.filter((x) => x.extras).length,
      gradeBars
    };
  }, [items]);

  const uniqueGrades = useMemo(() => {
    return ['Tümü', ...Array.from(new Set(items.map((x) => x.grade).filter(Boolean)))];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((x) => {
      if (statusFilter !== 'Tümü' && (x.status || 'Yeni') !== statusFilter) return false;
      if (gradeFilter !== 'Tümü' && x.grade !== gradeFilter) return false;
      if (!q) return true;
      return [x.id, x.parentName, x.phone, x.grade, x.note, x.adminNote]
        .some((f) => String(f || '').toLowerCase().includes(q));
    });
  }, [items, search, statusFilter, gradeFilter]);

  if (authState === 'checking') {
    return (
      <div className="adm-screen adm-center">
        <div className="adm-spinner" />
        <p style={{ color: '#e6ca7a', marginTop: '1rem', fontWeight: 600 }}>Güvenli oturum kontrol ediliyor...</p>
      </div>
    );
  }

  if (authState === 'locked') {
    return (
      <div className="adm-screen adm-center">
        <div className="adm-bg-orb adm-orb-1" aria-hidden="true" />
        <div className="adm-bg-orb adm-orb-2" aria-hidden="true" />

        <div className="adm-login-card">
          <div className="adm-login-seal">
            <img src="/assets/altincinar-logo.png" alt="Altınçınar Eğitim Kurumları" />
          </div>
          <span className="adm-eyebrow">GÜVENLİ YÖNETİM MERKEZİ</span>
          <h1>Altınçınar Admin Paneli</h1>
          <p className="adm-login-sub">
            Ön kayıtları, duyuruları ve kurum durumunu yönetmek için yönetici şifresini girin.
          </p>

          <form onSubmit={handleLogin} className="adm-login-form">
            <label className="adm-label">
              <span>Yönetici Şifresi</span>
              <div className="adm-pw-wrap">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifrenizi girin..."
                  autoComplete="current-password"
                  autoFocus
                  required
                />
                <button
                  type="button"
                  className="adm-pw-toggle"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? 'Şifreyi gizle' : 'Şifreyi göster'}
                >
                  {showPw ? 'Gizle' : 'Göster'}
                </button>
              </div>
            </label>

            {loginError && <div className="adm-error">{loginError}</div>}

            <button type="submit" className="adm-btn-gold adm-w-full" disabled={loginBusy}>
              {loginBusy ? 'Doğrulanıyor...' : 'Panele Giriş Yap →'}
            </button>
          </form>

          <div className="adm-login-footer">
            <Link href="/">← Ana Siteye Dön</Link>
            <span>{SITE.branch}</span>
          </div>
        </div>
        {toast && <div className="adm-toast">{toast}</div>}
      </div>
    );
  }

  const maxBar = Math.max(1, ...stats.gradeBars.map((b) => b[1]));

  return (
    <div className="adm-screen adm-layout">
      {/* Sidebar */}
      <aside className="adm-sidebar">
        <div className="adm-brand">
          <img src="/assets/altincinar-logo-sm.png" alt="Altınçınar" />
          <div>
            <strong>ALTINÇINAR</strong>
            <small>Yönetim Paneli</small>
          </div>
        </div>

        <nav className="adm-nav">
          <button type="button" className={tab === 'overview' ? 'is-active' : ''} onClick={() => setTab('overview')}>
            <span className="adm-nav-ico">◈</span> Genel Bakış
          </button>
          <button type="button" className={tab === 'registrations' ? 'is-active' : ''} onClick={() => setTab('registrations')}>
            <span className="adm-nav-ico">▤</span> Ön Kayıtlar
            <span className="adm-badge">{stats.yeni}</span>
          </button>
          <button type="button" className={tab === 'announcements' ? 'is-active' : ''} onClick={() => setTab('announcements')}>
            <span className="adm-nav-ico">●</span> Duyurular
            <span className="adm-badge adm-badge-soft">{announcements.length}</span>
          </button>
          <button type="button" className={tab === 'system' ? 'is-active' : ''} onClick={() => setTab('system')}>
            <span className="adm-nav-ico">⚙</span> Sistem
          </button>
        </nav>

        <div className="adm-side-foot">
          <Link href="/" className="adm-side-link">↗ Siteyi Görüntüle</Link>
          <button type="button" className="adm-logout-btn" onClick={handleLogout}>
            ⎋ Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="adm-main">
        <header className="adm-topbar">
          <div>
            <h1>
              {tab === 'overview' && 'Genel Bakış'}
              {tab === 'registrations' && 'Ön Kayıt Yönetimi'}
              {tab === 'announcements' && 'Duyuru Yönetimi'}
              {tab === 'system' && 'Sistem & Güvenlik'}
            </h1>
            <p>{SITE.officialName} · {SITE.phoneDisplay}</p>
          </div>
          <div className="adm-top-actions">
            <button type="button" className="adm-btn-ghost" onClick={loadAll} disabled={dataBusy}>
              {dataBusy ? 'Yenileniyor...' : '↻ Yenile'}
            </button>
            <a href="/api/admin/registrations/export" className="adm-btn-gold">
              ↓ Excel / CSV İndir
            </a>
          </div>
        </header>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="adm-section adm-fade-in">
            <div className="adm-stats-grid">
              <div className="adm-stat-card">
                <small>TOPLAM BAŞVURU</small>
                <strong>{stats.total}</strong>
                <span>Tüm ön kayıt talepleri</span>
              </div>
              <div className="adm-stat-card is-gold">
                <small>YENİ / BEKLEYEN</small>
                <strong>{stats.yeni}</strong>
                <span>Geri dönüş bekliyor</span>
              </div>
              <div className="adm-stat-card">
                <small>ARANDI / GÖRÜŞME</small>
                <strong>{stats.arandi + stats.gorusme}</strong>
                <span>Süreç devam ediyor</span>
              </div>
              <div className="adm-stat-card is-green">
                <small>KAYIT TAMAM</small>
                <strong>{stats.tamam}</strong>
                <span>Kesinleşen öğrenci</span>
              </div>
            </div>

            <div className="adm-two-col">
              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Sınıf Dağılımı</h2>
                  <span>{stats.yemekServis} kişi yemek/servis istedi</span>
                </div>
                {stats.gradeBars.length === 0 ? (
                  <div className="adm-empty">Henüz ön kayıt başvurusu yok.</div>
                ) : (
                  <div className="adm-bars">
                    {stats.gradeBars.map(([label, cnt]) => (
                      <div key={label} className="adm-bar-row">
                        <div className="adm-bar-meta">
                          <strong>{label}</strong>
                          <span>{cnt}</span>
                        </div>
                        <div className="adm-bar-track">
                          <div className="adm-bar-fill" style={{ width: `${Math.round((cnt / maxBar) * 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Son Başvurular</h2>
                  <button type="button" className="adm-link-btn" onClick={() => setTab('registrations')}>
                    Tümünü Gör →
                  </button>
                </div>
                {items.length === 0 ? (
                  <div className="adm-empty">İlk başvuru geldiğinde burada anında listelenecek.</div>
                ) : (
                  <div className="adm-recent-list">
                    {items.slice(0, 5).map((x) => (
                      <div key={x.id} className="adm-recent-item">
                        <div>
                          <strong>{x.parentName}</strong>
                          <small>{x.grade} · {x.phone}</small>
                        </div>
                        <span className={`adm-status ${STATUS_CLASS[x.status || 'Yeni'] || 'st-new'}`}>
                          {x.status || 'Yeni'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* REGISTRATIONS */}
        {tab === 'registrations' && (
          <div className="adm-section adm-fade-in">
            <div className="adm-toolbar">
              <input
                type="search"
                className="adm-input"
                placeholder="Veli adı, telefon, takip no veya not ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select className="adm-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="Tümü">Tüm Durumlar</option>
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <select className="adm-select" value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
                {uniqueGrades.map((g) => <option key={g} value={g}>{g === 'Tümü' ? 'Tüm Sınıflar' : g}</option>)}
              </select>
            </div>

            {filteredItems.length === 0 ? (
              <div className="adm-card adm-empty">Filtreye uyan kayıt bulunamadı.</div>
            ) : (
              <div className="adm-reg-list">
                {filteredItems.map((x) => {
                  const wa = cleanPhone(x.phone);
                  return (
                    <article key={x.id} className="adm-reg-card">
                      <div className="adm-reg-top">
                        <div>
                          <div className="adm-reg-title">
                            <strong>{x.parentName}</strong>
                            <span className="adm-id-chip">{x.id}</span>
                            <span className={`adm-status ${STATUS_CLASS[x.status || 'Yeni'] || 'st-new'}`}>
                              {x.status || 'Yeni'}
                            </span>
                          </div>
                          <small className="adm-reg-meta">
                            {x.grade} · {x.phone} · {x.extras ? 'Yemek/Servis İstedi' : 'Sadece Eğitim'} ·{' '}
                            {x.createdAt ? new Date(x.createdAt).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }) : ''}
                          </small>
                          {x.note && <p className="adm-parent-note">Veli Notu: {x.note}</p>}
                        </div>

                        <div className="adm-reg-actions">
                          <a href={`tel:${x.phone}`} className="adm-act-btn">Ara</a>
                          {wa && (
                            <a
                              href={`https://wa.me/${wa}?text=${encodeURIComponent(`Merhaba ${x.parentName}, Altınçınar Eğitim Kurumları'ndan (${SITE.phoneDisplay}) ön kayıt talebiniz (${x.grade}) için ulaşıyoruz.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="adm-act-btn is-wa"
                            >
                              WhatsApp
                            </a>
                          )}
                          <button type="button" className="adm-act-btn is-del" onClick={() => deleteRegistration(x.id, x.parentName)}>
                            Sil
                          </button>
                        </div>
                      </div>

                      <div className="adm-reg-bottom">
                        <select
                          className="adm-select"
                          value={x.status || 'Yeni'}
                          onChange={(e) => updateRegistration(x.id, { status: e.target.value })}
                        >
                          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>

                        <input
                          type="text"
                          className="adm-input"
                          placeholder="Yönetici notu ekle (örn: Cumartesi 14:00 görüşme)..."
                          value={noteDrafts[x.id] ?? ''}
                          onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [x.id]: e.target.value }))}
                        />
                        <button
                          type="button"
                          className="adm-btn-ghost"
                          onClick={() => updateRegistration(x.id, { adminNote: noteDrafts[x.id] ?? '' })}
                        >
                          Notu Kaydet
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ANNOUNCEMENTS */}
        {tab === 'announcements' && (
          <div className="adm-section adm-fade-in">
            <div className="adm-two-col">
              <form className="adm-card adm-ann-form" onSubmit={addAnnouncement}>
                <div className="adm-card-head">
                  <h2>Yeni Duyuru Yayınla</h2>
                </div>
                <label className="adm-label">
                  <span>Başlık</span>
                  <input
                    type="text"
                    className="adm-input"
                    placeholder="Örn: Ocak Ayı Türkiye Geneli LGS Denemesi"
                    value={annForm.title}
                    onChange={(e) => setAnnForm((p) => ({ ...p, title: e.target.value }))}
                    required
                  />
                </label>
                <div className="adm-form-row">
                  <label className="adm-label">
                    <span>Kategori</span>
                    <select
                      className="adm-select"
                      value={annForm.category}
                      onChange={(e) => setAnnForm((p) => ({ ...p, category: e.target.value }))}
                    >
                      <option value="Duyuru">Duyuru</option>
                      <option value="Deneme">Deneme Sınavı</option>
                      <option value="Kayıt">Kayıt / Kamp</option>
                    </select>
                  </label>
                  <label className="adm-label">
                    <span>Tarih Etiketi</span>
                    <input
                      type="text"
                      className="adm-input"
                      placeholder="Örn: 18 Ocak 2027"
                      value={annForm.dateLabel}
                      onChange={(e) => setAnnForm((p) => ({ ...p, dateLabel: e.target.value }))}
                    />
                  </label>
                </div>
                <label className="adm-label">
                  <span>Özet Açıklama</span>
                  <textarea
                    rows={4}
                    className="adm-input"
                    placeholder="Duyuru detayını yazın..."
                    value={annForm.summary}
                    onChange={(e) => setAnnForm((p) => ({ ...p, summary: e.target.value }))}
                    required
                  />
                </label>
                <button type="submit" className="adm-btn-gold" disabled={annBusy}>
                  {annBusy ? 'Yayınlanıyor...' : '+ Duyuruyu Yayınla'}
                </button>
              </form>

              <div className="adm-card">
                <div className="adm-card-head">
                  <h2>Yayındaki Ek Duyurular</h2>
                  <span>{announcements.length} kayıt</span>
                </div>
                {announcements.length === 0 ? (
                  <div className="adm-empty">Henüz panelden eklenmiş özel duyuru yok.</div>
                ) : (
                  <div className="adm-recent-list">
                    {announcements.map((a) => (
                      <div key={a.id} className="adm-ann-item">
                        <div>
                          <div className="adm-reg-title">
                            <span className="adm-id-chip">{a.category}</span>
                            <small>{a.dateLabel}</small>
                          </div>
                          <strong>{a.title}</strong>
                          <p>{a.summary}</p>
                        </div>
                        <button type="button" className="adm-act-btn is-del" onClick={() => deleteAnnouncement(a.id)}>
                          Kaldır
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SYSTEM */}
        {tab === 'system' && (
          <div className="adm-section adm-fade-in">
            <div className="adm-two-col">
              <div className="adm-card">
                <div className="adm-card-head"><h2>Platform Durumu</h2></div>
                <div className="adm-kv-list">
                  <div><span>Altyapı</span><strong>{health?.framework || 'Next.js + Node.js'}</strong></div>
                  <div><span>Node.js Sürümü</span><strong>{health?.nodeVersion || '—'}</strong></div>
                  <div><span>Altınçınar AI Bağlantısı</span><strong>{health?.aiConfigured ? 'Aktif (Sunucu Proxy)' : 'API Anahtarı Eksik'}</strong></div>
                  <div><span>Aktif Telefon</span><strong>{SITE.phoneDisplay}</strong></div>
                  <div><span>Kurum Adresi</span><strong>{SITE.branch}</strong></div>
                  <div><span>Çalışma Durumu</span><strong>{health?.status?.label || '—'}</strong></div>
                </div>
              </div>

              <div className="adm-card">
                <div className="adm-card-head"><h2>Hızlı Sayfalar &amp; Güvenlik</h2></div>
                <p className="adm-sys-note">
                  Bu yönetici paneli <strong>HMAC-SHA256 imzalı HttpOnly çerez</strong> ile korunmaktadır ve arama motorlarına kapatılmıştır (`robots.txt`).
                  Şifreyi üretimde değiştirmek için sunucu ortam değişkenlerinde <code>ADMIN_PASSWORD</code> değerini tanımlayabilirsiniz.
                </p>
                <div className="adm-quick-grid">
                  <Link href="/" className="adm-btn-ghost">Ana Sayfa</Link>
                  <Link href="/lgs" className="adm-btn-ghost">LGS 2027</Link>
                  <Link href="/duyurular" className="adm-btn-ghost">Duyurular</Link>
                  <Link href="/hakkimizda" className="adm-btn-ghost">Hakkımızda</Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && <div className="adm-toast">{toast}</div>}
    </div>
  );
}

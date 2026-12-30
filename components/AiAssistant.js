'use client';

import { useState, useRef, useEffect } from 'react';
import { SITE } from '@/lib/siteData';
import { useSite } from '@/components/SiteProvider';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatAiMarkdown(raw) {
  let html = escapeHtml(raw)
    .replace(/\$\$([^$]+)\$\$/g, '$1')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 / $2');
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(?:^|\n)[*-] (.+)/g, '\n<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/gs, (m) => `<ul>${m.replace(/\n/g, '')}</ul>`);
  return html.replace(/\n/g, '<br/>');
}

const WELCOME_MSG = {
  id: 'welcome',
  role: 'assistant',
  html: `Merhaba! Ben <strong>Altınçınar AI</strong> 🌳<br/>Keçiören Subayevleri şubemiz (<strong>${SITE.phoneDisplay}</strong>), 1–8. sınıf programlarımız ve LGS hakkında bilgi verebilir; ayrıca <strong>istediğin her soruyu</strong> anında yanıtlayabilirim!`
};

const QUICK_CHIPS = [
  { label: '1–8. Sınıf', prompt: '1–8. sınıf programlarınız nelerdir?' },
  { label: 'Hizmetler', prompt: 'Altınçınar Eğitim Kurumları hangi hizmetleri veriyor?' },
  { label: 'Adres & Tel', prompt: 'Keçiören Subayevleri adresiniz, çalışma saatleriniz ve telefon numaranız nedir?' },
  { label: 'LGS Taktik', prompt: "LGS'ye nasıl hazırlanmalıyım? Kısa taktik ver." }
];

export default function AiAssistant() {
  const { showToast } = useSite();
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [keyOpen, setKeyOpen] = useState(false);
  const [keyDraft, setKeyDraft] = useState('');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  const sendPrompt = async (rawText) => {
    const clean = rawText.trim();
    if (!clean || loading) return;

    const userEntry = { id: `u-${Date.now()}`, role: 'user', text: clean, html: escapeHtml(clean) };
    const nextMessages = [...messages, userEntry];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    const apiHistory = nextMessages
      .filter((m) => m.id !== 'welcome')
      .slice(-14)
      .map((m) => ({ role: m.role, content: m.text }));

    let customKey = '';
    try { customKey = (localStorage.getItem('altincinar_ai_key') || '').trim(); } catch {}

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (customKey) headers['x-custom-ai-key'] = customKey;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers,
        body: JSON.stringify({ messages: apiHistory })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);

      const replyText = data.reply || 'Şu an yanıt üretemedim, lütfen tekrar dener misin?';
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: 'assistant', text: replyText, html: formatAiMarkdown(replyText) }
      ]);
    } catch (err) {
      const errHtml = `Üzgünüm, şu an bağlantıda sorun var (${escapeHtml(err.message)}). Bilgi için doğrudan <strong>${SITE.phoneDisplay}</strong> numaramızı arayabilirsin.`;
      setMessages((prev) => [...prev, { id: `e-${Date.now()}`, role: 'assistant', text: err.message, html: errHtml }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveKey = () => {
    const val = keyDraft.trim();
    if (val) {
      try { localStorage.setItem('altincinar_ai_key', val); } catch {}
      showToast('Özel asistan anahtarı kaydedildi!');
    } else {
      try { localStorage.removeItem('altincinar_ai_key'); } catch {}
      showToast('Sunucu varsayılan anahtarına dönüldü.');
    }
    setKeyOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="ai-fab magnetic"
        id="aiFab"
        aria-label="Altınçınar Eğitim Asistanını Aç"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="ai-fab-ring" aria-hidden="true" />
        <span className="ai-fab-icon" aria-hidden="true">
          {/* Özel Altınçınar Sohbet & Çınar Yaprağı İkonu */}
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            <path d="M9.5 14c1.2-2.6 3.1-4.1 5.6-4.7-.5 2.5-1.9 4.4-4.5 5.3" />
          </svg>
        </span>
        <span className="ai-fab-label">Altınçınar AI</span>
      </button>

      <aside className={`ai-panel${open ? ' is-open' : ''}${wide ? ' is-wide' : ''}`} id="aiPanel" aria-label="Altınçınar AI Asistan" aria-hidden={!open}>
        <header className="ai-header">
          <div className="ai-header-left">
            <span className="ai-avatar">
              <img src="/assets/altincinar-logo-sm.png" alt="" />
            </span>
            <div>
              <strong>Altınçınar AI</strong>
              <small><span className="ai-live-dot" /> Çevrimiçi · Her Şeyi Sor</small>
            </div>
          </div>
          <div className="ai-header-actions">
            <button type="button" className="ai-icon-btn" title="API Anahtarı" aria-label="API anahtarı ayarları" onClick={() => setKeyOpen((v) => !v)}>⚙</button>
            <button type="button" className="ai-icon-btn" title="Genişlet / Daralt" aria-label="Boyut değiştir" onClick={() => setWide((v) => !v)}>⤢</button>
            <button type="button" className="ai-icon-btn" title="Temizle" aria-label="Sohbeti temizle" onClick={() => setMessages([WELCOME_MSG])}>↺</button>
            <button type="button" className="ai-icon-btn" title="Kapat" aria-label="Asistanı kapat" onClick={() => setOpen(false)}>×</button>
          </div>
        </header>

        {keyOpen && (
          <div className="ai-key-box">
            <input
              type="password"
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              placeholder="Özel API anahtarı (opsiyonel)"
            />
            <button type="button" className="ai-key-save" onClick={handleSaveKey}>Kaydet</button>
          </div>
        )}

        <div className="ai-messages" ref={listRef} role="log" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`ai-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}`}>
              <div className="ai-bubble" dangerouslySetInnerHTML={{ __html: m.html }} />
            </div>
          ))}
          {loading && (
            <div className="ai-msg is-bot">
              <div className="ai-bubble">
                <span className="ai-typing"><span /><span /><span /></span>
              </div>
            </div>
          )}
        </div>

        <div className="ai-chips">
          {QUICK_CHIPS.map((c) => (
            <button
              key={c.label}
              type="button"
              className="ai-chip"
              onClick={() => { setOpen(true); sendPrompt(c.prompt); }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <form
          className="ai-input-bar"
          onSubmit={(e) => { e.preventDefault(); sendPrompt(input); }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Herhangi bir soru yazın..."
            autoComplete="off"
            required
          />
          <button type="submit" className="ai-send-btn" disabled={loading} aria-label="Gönder">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </aside>
    </>
  );
}

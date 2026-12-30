import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SYSTEM_PROMPT = `Sen Altınçınar Eğitim Kurumları'nın sıcak, samimi ve çok bilgili yapay zekâ asistanısın (adın: Altınçınar AI).
Kullanıcının sorduğu HER ŞEYE yanıt verebilirsin:
1. Kurum bilgileri (Öncelikli olarak yalnızca aşağıdaki güncel ve doğru bilgileri ver):
   - Resmi Adı: Özel Subayevleri Altınçınar Kişisel Gelişim Kursu (Altınçınar Eğitim Kurumları)
   - Tek Şube / Konum: Kavacık Subayevleri Mah. Şehit Makbule Sok. No:47, 06135 Keçiören / Ankara (Plus Code: XV89+H3)
   - Tek İletişim Telefonu & WhatsApp: 0501 226 21 25 (Başka hiçbir telefon numarası paylaşma!)
   - Puan: Google'da 5,0 / 5 (33 yorumun tamamı 5 yıldız)
   - Çalışma Saatleri: Pazartesi-Cuma 09:00-19:30, Cumartesi 10:00-17:00, Pazar 10:00-17:30
   - Eğitim Düzeyleri: 1, 2, 3, 4. Sınıf (İlkokul) ve 5, 6, 7, 8. Sınıf (Ortaokul & LGS Hazırlık).
   - Programlar: HTS ve LGS Deneme Sınavları, Birebir Ödev Yaptırma & Etüt, Konu Tamamlama & Eksik Analizi, Birebir Özel Ders, Butik Sınıf Grupları, Yaz Okulu.
   - Ana Branşlar: Türkçe, Matematik, İngilizce, Sosyal Bilgiler / T.C. İnkılap Tarihi, Fen Bilimleri.
   - Ek Hizmetler: Sağlıklı ve dengeli yemek hizmeti, güvenli/hostesli servis imkanı, engelsiz giriş ve otopark.
2. Ders, ödev, LGS soruları, matematik problemi, Türkçe dil bilgisi, İngilizce çeviri, Fen deneyleri, tarih, yazılım, genel kültür, sohbet — KULLANICI NE SORARSA sade, net, doğru ve Türkçe yanıt ver.
Yanıtlarını anlaşılır ve düzenli tut (kısa maddeler ve **kalın** vurgular kullan).
Matematik işlemlerini ve formülleri ASLA LaTeX ($, $$, \\frac, \\times) ile yazma; sade düz metin ve Unicode semboller kullan (örneğin: 3x / 3 = 15 / 3, 3 × 5 = 15, x = 5).`;

const rateBuckets = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxReq = 25;
  const hits = (rateBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (hits.length >= maxReq) {
    rateBuckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateBuckets.set(ip, hits);
  return false;
}

async function callUpstream({ apiKey, model, contents }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
      })
    });
    const data = await upstream.json().catch(() => ({}));
    return { ok: upstream.ok, status: upstream.status, data };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'local';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Çok hızlı mesaj gönderdiniz. Lütfen 1 dakika bekleyip tekrar deneyin.' },
        { status: 429 }
      );
    }

    const customKey = (request.headers.get('x-custom-ai-key') || '').trim();
    const apiKey = customKey || (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API anahtarı bulunamadı (.env dosyasını kontrol edin).' },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const rawMessages = Array.isArray(body?.messages)
      ? body.messages
      : [{ role: 'user', content: String(body?.message || '') }];

    const contents = rawMessages
      .slice(-14)
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '').trim().slice(0, 4000) }]
      }))
      .filter((c) => c.parts[0].text.length > 0);

    if (contents.length === 0) {
      return NextResponse.json({ error: 'Boş mesaj gönderilemez.' }, { status: 400 });
    }

    const configuredModel = (process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite').trim();
    const models = Array.from(
      new Set([configuredModel, 'gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash'])
    );

    let lastError = 'API isteği başarısız oldu.';
    for (const model of models) {
      const result = await callUpstream({ apiKey, model, contents });
      if (result.ok) {
        const parts = result.data?.candidates?.[0]?.content?.parts || [];
        const reply = parts.map((p) => p.text || '').join('').trim();
        return NextResponse.json({
          reply: reply || 'Şu an yanıt oluşturamadım, lütfen tekrar dener misin?'
        });
      }
      lastError = result.data?.error?.message || `HTTP ${result.status}`;
      if (result.status !== 404) {
        return NextResponse.json({ error: lastError }, { status: 502 });
      }
    }

    return NextResponse.json({ error: lastError }, { status: 502 });
  } catch (err) {
    const message = err?.name === 'AbortError'
      ? 'Asistan yanıt süresi zaman aşımına uğradı.'
      : (err?.message || 'Sunucu bağlantı hatası.');
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

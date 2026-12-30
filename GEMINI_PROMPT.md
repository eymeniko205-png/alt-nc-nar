# SIFIR SOHBET DEVAM PROMPTU (v8.0 — React / Next.js + Node.js)

Sohbetin silinirse aşağıdaki metni kopyalayıp `altincinar-egitim-react-nodejs-v8.zip` dosyasıyla birlikte yeni bir sohbete yapıştırarak kaldığın yerden birebir devam edebilirsin.

---

```text
Merhaba! Ekte "Altınçınar Eğitim Kurumları" kurumsal web projesinin güncel React (Next.js 14 App Router) + Node.js v8.0 kaynak kodları (.zip) yer alıyor. Bu proje üzerinde çalışmaya kaldığımız yerden devam edeceğiz. Aşağıdaki tüm kuralları ve güncel bilgileri kesin referans olarak kabul et:

1. KURUM BİLGİLERİ (DEĞİŞTİRİLEMEZ SABİTLER)
- Resmi Adı: Özel Subayevleri Altınçınar Kişisel Gelişim Kursu (Altınçınar Eğitim Kurumları)
- Tek Şube / Adres: Kavacık Subayevleri Mah. Şht. Makbule Sk. No:47, 06135 Keçiören / Ankara (Plus Code: XV89+H3)
- TEK TELEFON & WHATSAPP NUMARASI: 0501 226 21 25 (tel:05012262125 | WhatsApp: 905012262125)
  * KRİTİK KURAL: Sitenin hiçbir yerinde, API promptunda, sayfalarda veya JSON-LD içinde başka hiçbir telefon numarası veya başka şube bilgisi KESİNLİKLE yer almayacak.
- Google Puanı: 5,0 / 5 (33 gerçek Google yorumunun tamamı 5 yıldız)
- Çalışma Saatleri: Pazartesi–Cuma 09:00–19:30 | Cumartesi 10:00–17:00 | Pazar 10:00–17:30
- Kurumsal Anlaşma: Emniyet Teşkilatı Sendikası üyeleri, emekli mensupları ve 1. derece yakınlarına özel %30 indirim.

2. GÜNCEL KADROMUZ VE ROL KURALI (ÇOK ÖNEMLİ!)
- Kurum Müdürü: Selda Hoca (soyismi şimdilik ekli değil)
- Müdür Yardımcısı & Türkçe Öğretmeni + Rehberlik Desteği: Beyhan Efe
  * KURAL: Rehberlik, öğrenci koçluğu, çalışma takibi ve LGS rehberlik yardımlarında Beyhan Efe belirtilir (LGS sayfası, Başarılar karşılaştırması, AI asistanı vb.).
- Rehberlik Öğretmeni (SADECE Kadromuz bölümünde): Emine Hoca
  * KURAL: Emine Hoca YALNIZCA Kadromuz listesinde (hakkimizda#kadromuz / STAFF_LIST) belirtilir; diğer sayfalardaki rehberlik/LGS metinlerinde geçmez.
- Matematik Öğretmeni: Sema Hoca
- Sosyal Bilgiler Öğretmeni: Seyhan Hoca
- İngilizce Öğretmeni: Didem Koyuncu

3. MİMARİ: REACT 18 + NEXT.JS 14 (APP ROUTER) + NODE.JS (VERCEL UYUMLU)
- Tek veri kaynağı: `lib/siteData.js`
- Global stiller: `app/style.css` + `app/animations.css` (yalnızca `app/layout.js` içinde import edilir)
- 8 Sayfa (`app/**/page.js` Server Component + `components/pages/*Client.js`):
  `/`, `/programlar`, `/lgs`, `/hizmetler`, `/basarilarimiz`, `/hakkimizda`, `/duyurular`, `/iletisim` + `app/not-found.js`
- Node.js API Rotaları (`app/api/*/route.js`):
  `POST /api/chat` (sunucu proxy'si — istemcide API key yok), `POST /api/register` (yerelde `data/registrations.json`, Vercel'de `/tmp/altincinar-data/registrations.json` uyumlu), `GET /api/registrations`, `GET /api/health`, `GET /api/site-info`.

4. KESİN TASARIM, LOGO, SEO & ANİMASYON KURALLARI
- 4-köşeli yapay zekâ/Gemini logosu veya arayüzde "Gemini" kelimesi KESİNLİKLE kullanılmayacak (Altınçınar sohbet + çınar yaprağı ikonu korunacak).
- Resmi Yüklenen Logo (`public/assets/altincinar-logo.png`, `altincinar-logo-transparent.png`, `favicon.svg`, `favicon.ico` ve tüm RGBA PNG faviconlar) dış köşeleri %100 şeffaf ve kenarlara tam sığdırılmış dairesel mühür olarak korunacak; üzerine çift yazı bindirilmeyecek.
- Kapatıp açılabilir 2027 Yeni Yıl GUI'si (`components/NewYearGui.js`, `localStorage: altincinar_newyear_2027`) korunacak.
- Zengin SEO anahtar kelimeleri (`metadata.keywords`, Schema.org `areaServed`/`knowsAbout`/`keywords`, Footer etiket şeridi) korunacak.
- Bol, 60+ FPS insan yapımı butik animasyonlar (editoryal maskeli başlık girişi, el çizimi altın fırça alt çizgiler, fotoğraf perde açılışı, 3D specular glare tilt, manyetik ripple butonlar, rolling LGS puan göstergesi, rüzgâra duyarlı çınar yaprakları, altın halkalı yukarı çık butonu); ASLA yapay zekâsal neon/glitch/cyberpunk efekt eklenmeyecek.

Şimdi bu proje üzerinde yapmak istediğim yeni geliştirme şu:
[BURAYA YENİ İSTEĞİNİ YAZ]
```


6. v8.0 PERFORMANS & TÜRKÇE TİPOGRAFİ KURALLARI (BOZULMAYACAK)
- Fontlar: `next/font/google` ile `Playfair_Display` (--font-serif), `Rubik` (--font-display) ve `Plus_Jakarta_Sans` (--font-body) `subsets: ['latin', 'latin-ext']` ile self-host edilir. ASLA Türkçe Ş/Ç/Ğ/İ desteği olmayan Fredoka veya Cinzel fontuna geri dönülmez.
- Kasma Koruması: Scroll olaylarında ASLA React `useState` çağrılmaz; `filter: blur()` animasyonu, marquee kartlarında `backdrop-filter` veya sürekli dönen tam ekran parçacık canvas'ları eklenmez.

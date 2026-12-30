import IletisimClient from '@/components/pages/IletisimClient';
import { GLOBAL_KEYWORDS } from '@/lib/siteData';

export const metadata = {
  title: "İletişim, Harita & Ön Kayıt",
  description: "Altınçınar Eğitim Kurumları iletişim: Kavacık Subayevleri Mah. Şht. Makbule Sk. No:47, 06135 Keçiören / Ankara. Telefon & WhatsApp: 0501 226 21 25.",
  keywords: [
    ...["Altınçınar Eğitim iletişim", "Altınçınar telefon 0501 226 21 25", "Kavacık Subayevleri Şehit Makbule Sokak No 47", "Keçiören etüt ön kayıt formu", "Subayevleri kurs çalışma saatleri", "engelsiz girişli etüt merkezi Keçiören"],
    ...GLOBAL_KEYWORDS
  ]
};

export default function Page() {
  return <IletisimClient />;
}

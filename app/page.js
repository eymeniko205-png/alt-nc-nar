import HomeClient from '@/components/pages/HomeClient';
import { GLOBAL_KEYWORDS } from '@/lib/siteData';

export const metadata = {
  title: { absolute: "Altınçınar Eğitim Kurumları | Keçiören Subayevleri · 1–8. Sınıf & LGS" },
  description: "Ankara Keçiören Subayevleri Altınçınar Eğitim Kurumları — 1–8. sınıf İlkokul, Ortaokul, LGS 2027 Hazırlık, Özel Ders, Butik Gruplar, Yemek ve Servis. 5,0★ Google puanı (33 yorum). Tel: 0501 226 21 25",
  keywords: [
    ...["Altınçınar Eğitim Kurumları", "Keçiören etüt merkezi", "Subayevleri etüt merkezi", "Kavacık Subayevleri LGS kursu", "Ankara Keçiören en iyi etüt merkezi", "1-8. sınıf ödev yaptırma", "yemekli etüt Keçiören", "servisli etüt Subayevleri", "butik sınıf grupları Ankara", "0501 226 21 25"],
    ...GLOBAL_KEYWORDS
  ]
};

export default function Page() {
  return <HomeClient />;
}

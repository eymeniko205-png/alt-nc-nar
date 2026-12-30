import BasarilarimizClient from '@/components/pages/BasarilarimizClient';
import { GLOBAL_KEYWORDS } from '@/lib/siteData';

export const metadata = {
  title: "Başarılar & 5,0★ Google Yorumları",
  description: "Altınçınar Eğitim Kurumları Google’da 33/33 tam 5,0 yıldız! Gerçek veli ve LGS öğrenci yorumları, butik eğitim farkımız ve akademik takip sistemimiz. Tel: 0501 226 21 25",
  keywords: [
    ...["Altınçınar Eğitim yorumları", "Keçiören en iyi kurs merkezi", "Subayevleri etüt tavsiyesi", "Google 5 yıldızlı etüt merkezi Ankara", "LGS net artışı başarı hikayeleri", "butik kurs farkı"],
    ...GLOBAL_KEYWORDS
  ]
};

export default function Page() {
  return <BasarilarimizClient />;
}

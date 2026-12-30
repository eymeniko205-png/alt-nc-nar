import ProgramlarClient from '@/components/pages/ProgramlarClient';
import { GLOBAL_KEYWORDS } from '@/lib/siteData';

export const metadata = {
  title: "Eğitim Programları (1–8. Sınıf & LGS)",
  description: "Keçiören Subayevleri Altınçınar Eğitim Kurumları 1–4. sınıf İlkokul, 5–8. sınıf Ortaokul, LGS hazırlık programları ve 5 ana branş (Türkçe, Matematik, İngilizce, Sosyal, Fen). Tel: 0501 226 21 25",
  keywords: [
    ...["1. sınıf etüt Keçiören", "2. sınıf okuma anlama etüt", "3. sınıf fen matematik kursu", "4. sınıf ortaokula hazırlık", "5. sınıf ortaokul etüt", "6. sınıf yazılı hazırlık", "7. sınıf LGS temel kursu", "8. sınıf LGS hazırlık Subayevleri", "Türkçe Matematik Fen İngilizce Sosyal kursu", "HTS deneme sınavları Keçiören"],
    ...GLOBAL_KEYWORDS
  ]
};

export default function Page() {
  return <ProgramlarClient />;
}

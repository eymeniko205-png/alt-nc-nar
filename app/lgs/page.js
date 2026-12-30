import { GLOBAL_KEYWORDS } from '@/lib/siteData';
import LgsClient from '@/components/pages/LgsClient';

export const metadata = {
  title: 'LGS 2027 Hazırlık Programı',
  description: 'Altınçınar LGS 2027 Hazırlık Programı: Canlı LGS 2027 geri sayımı, Türkiye geneli deneme maratonu ve birebir rehberlik ve koçluk desteği. Tel: 0501 226 21 25',
  keywords: [
    ...GLOBAL_KEYWORDS,
    'LGS 2027 hazırlık Keçiören',
    'Subayevleri LGS dershanesi',
    '8. sınıf LGS deneme kampı Ankara',
    'LGS yeni nesil matematik kursu',
    'LGS paragraf ve sözel mantık',
    'birebir LGS koçluğu Keçiören',
    'hafta sonu LGS kampı'
  ]
};

export default function LgsPage() {
  return <LgsClient />;
}

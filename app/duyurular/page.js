import { GLOBAL_KEYWORDS } from '@/lib/siteData';
import DuyurularClient from '@/components/pages/DuyurularClient';

export const metadata = {
  title: 'Duyurular & Akademik Takvim',
  description: '2027 Yeni Yıl erken kayıt fırsatları, HTS & LGS deneme takvimi, sömestr kampı, yaz okulu ve sıkça sorulan sorular. Tel: 0501 226 21 25',
  keywords: [
    ...GLOBAL_KEYWORDS,
    'Altınçınar 2027 erken kayıt',
    'Keçiören etüt kayıt tarihleri',
    'sömestr LGS kampı Keçiören',
    'Subayevleri yaz okulu kayıt',
    'etüt merkezi sıkça sorulan sorular'
  ]
};

export default function DuyurularPage() {
  return <DuyurularClient />;
}

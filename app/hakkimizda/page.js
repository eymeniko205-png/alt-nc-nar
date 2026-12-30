import { GLOBAL_KEYWORDS } from '@/lib/siteData';
import HakkimizdaClient from '@/components/pages/HakkimizdaClient';

export const metadata = {
  title: 'Hakkımızda & Galeri',
  description: 'Özel Subayevleri Altınçınar Kişisel Gelişim Kursu: Keçiören Subayevleri’nde 1–8. sınıf eğitim yaklaşımımız, 5,0★ Google memnuniyetimiz ve kurum galerimiz. Tel: 0501 226 21 25',
  keywords: [
    ...GLOBAL_KEYWORDS,
    'Altınçınar Eğitim Kurumları hakkında',
    'Özel Subayevleri Altınçınar Kişisel Gelişim Kursu galeri'
  ]
};

export default function HakkimizdaPage() {
  return <HakkimizdaClient />;
}

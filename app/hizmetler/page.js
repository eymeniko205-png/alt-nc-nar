import HizmetlerClient from '@/components/pages/HizmetlerClient';
import { GLOBAL_KEYWORDS } from '@/lib/siteData';

export const metadata = {
  title: "Hizmetlerimiz (Etüt, Özel Ders, Yemek & Servis)",
  description: "Keçiören Subayevleri Altınçınar hizmetleri: HTS & LGS denemeleri, birebir ödev yaptırma, konu tamamlama, birebir özel ders, butik sınıflar, yaz okulu, sağlıklı yemek ve hostesli servis. Tel: 0501 226 21 25",
  keywords: [
    ...["birebir ödev yaptırma Keçiören", "konu tamamlama etüdü Subayevleri", "birebir özel ders Ankara Keçiören", "butik sınıf etüt merkezi", "yemekli etüt merkezi Subayevleri", "hostesli okul servisi Keçiören", "Keçiören yaz okulu 2027"],
    ...GLOBAL_KEYWORDS
  ]
};

export default function Page() {
  return <HizmetlerClient />;
}

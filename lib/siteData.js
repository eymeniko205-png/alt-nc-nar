export const SITE = {
  name: 'Altınçınar Eğitim Kurumları',
  officialName: 'Özel Subayevleri Altınçınar Kişisel Gelişim Kursu',
  branch: 'Keçiören Subayevleri',
  address: 'Kavacık Subayevleri Mah. Şht. Makbule Sk. No:47, 06135 Keçiören / Ankara',
  plusCode: 'XV89+H3',
  phoneDisplay: '0501 226 21 25',
  phoneTel: '05012262125',
  whatsapp: '905012262125',
  googleMapsUrl: 'https://www.google.com/maps/place//data=!4m2!3m1!1s0x14d34d34de41ceab:0x96b51c84e8096db3',
  osmEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=32.8622%2C39.9629%2C32.8732%2C39.9699&layer=mapnik&marker=39.966438%2C32.867687',
  rating: '5,0',
  reviewCount: 33
};

export const GLOBAL_KEYWORDS = [
  'Altınçınar Eğitim Kurumları',
  'Özel Subayevleri Altınçınar Kişisel Gelişim Kursu',
  'Keçiören etüt merkezi',
  'Subayevleri etüt merkezi',
  'Kavacık Subayevleri kurs',
  'Ankara Keçiören LGS kursu',
  'Subayevleri LGS hazırlık',
  'Keçiören 8. sınıf LGS dershanesi',
  'Keçiören ilkokul etüt merkezi',
  'Keçiören ortaokul etüt merkezi',
  '1-8. sınıf ödev yaptırma Keçiören',
  'yemekli etüt merkezi Keçiören',
  'servisli etüt merkezi Subayevleri',
  'hostesli okul servisi etüt',
  'butik sınıf grupları Ankara',
  'birebir özel ders Keçiören',
  'konu tamamlama ve eksik analizi',
  'HTS deneme sınavları',
  'Türkiye geneli LGS deneme sınavı Keçiören',
  'Keçiören yaz okulu',
  'Subayevleri kişisel gelişim kursu',
  'Aydınlıkevler etüt merkezi',
  'Hasköy etüt ve LGS kursu',
  'Kalaba etüt merkezi',
  'Etlik LGS hazırlık kursu',
  '0501 226 21 25'
];

export const FOOTER_SEO_TAGS = [
  { label: 'Keçiören Etüt Merkezi', href: '/hizmetler' },
  { label: 'Subayevleri LGS 2027 Hazırlık', href: '/lgs' },
  { label: '1–4. Sınıf İlkokul Etüt', href: '/programlar#ilkokul' },
  { label: '5–8. Sınıf Ortaokul Programı', href: '/programlar#ortaokul' },
  { label: 'Birebir Ödev Yaptırma', href: '/hizmetler' },
  { label: 'Butik Sınıf Grupları', href: '/basarilarimiz' },
  { label: 'Birebir Özel Ders Keçiören', href: '/hizmetler' },
  { label: 'Yemekli & Servisli Etüt', href: '/hizmetler' },
  { label: 'HTS & LGS Deneme Sınavları', href: '/lgs' },
  { label: 'Keçiören Yaz Okulu', href: '/duyurular' },
  { label: '5,0★ Google Veli Yorumları', href: '/basarilarimiz' },
  { label: 'Kavacık Subayevleri Kurs', href: '/iletisim' }
];

export const HOURS_LIST = [
  { day: 'Pazartesi', val: '09:00–19:30', d: 1 },
  { day: 'Salı', val: '09:00–19:30', d: 2 },
  { day: 'Çarşamba', val: '09:00–19:30', d: 3 },
  { day: 'Perşembe', val: '09:00–19:30', d: 4 },
  { day: 'Cuma', val: '09:00–19:30', d: 5 },
  { day: 'Cumartesi', val: '10:00–17:00', d: 6 },
  { day: 'Pazar', val: '10:00–17:30', d: 0 }
];

export const STAFF_LIST = [];

export const GRADE_DATA = {
  1: {
    stage: 'ilkokul',
    badge: '1. SINIF · İLKOKUL',
    title: 'Okul Sevgisi & Güçlü Temel',
    description: 'Okuma-yazma sürecini keyifli hale getiriyor, temel matematik becerilerini ve düzenli ödev alışkanlığını sevgiyle kazandırıyoruz.',
    features: ['Okuma-yazma pekiştirme', 'Günlük birebir ödev desteği', 'Eğlenceli matematik oyunları', 'İngilizce kelime & dinleme'],
    chips: ['Pzt–Cum Etüt', 'Yemek & Servis', 'Haftalık Veli Notu'],
    rate: 96, statTitle: 'Uyum & Okuma Takibi', statSub: 'Haftalık veli bilgilendirmesi'
  },
  2: {
    stage: 'ilkokul',
    badge: '2. SINIF · İLKOKUL',
    title: 'Anlayarak Okuma & İşlem Hızı',
    description: 'Okuduğunu anlama, temel dört işlem becerisi ve düzenli konu tamamlama çalışmalarıyla özgüvenli öğrenciler yetiştiriyoruz.',
    features: ['HTS değerlendirme sınavları', 'Akıcı okuma & anlama', 'Dört işlem hız geliştirme', 'Günlük ödev yaptırma'],
    chips: ['HTS Takibi', 'Konu Tekrarı', 'Aylık Karne'],
    rate: 95, statTitle: 'HTS Hazırlık Seviyesi', statSub: 'Düzenli gelişim analizi'
  },
  3: {
    stage: 'ilkokul',
    badge: '3. SINIF · İLKOKUL',
    title: 'Analitik Düşünme & Branş Gücü',
    description: 'Fen Bilimleri ve Matematik derslerinde sağlam köprü kuruyor, eksik konuları anlık tespit edip zamanında tamamlıyoruz.',
    features: ['Konu tamamlama etütleri', 'Fen Bilimleri deney etkinlikleri', 'Yeni nesil soru çalışmaları', 'İngilizce konuşma pratiği'],
    chips: ['5 Branş Desteği', 'Eksik Tamamlama', 'Ödev Kulübü'],
    rate: 95, statTitle: 'Konu Tamamlama Oranı', statSub: 'Birebir eksik analizi'
  },
  4: {
    stage: 'ilkokul',
    badge: '4. SINIF · İLKOKUL',
    title: 'Ortaokula Güçlü Geçiş',
    description: 'İlkokulu eksiksiz tamamlayıp ortaokul temposuna hazır hale getiriyor; deneme pratiği ve zaman yönetimi kazandırıyoruz.',
    features: ['Kapsamlı HTS denemeleri', 'Sosyal Bilgiler özet kampı', 'Matematik & Fen soru çözümü', 'Ortaokula uyum rehberliği'],
    chips: ['Deneme Sınavları', 'Zaman Yönetimi', 'Birebir Koçluk'],
    rate: 97, statTitle: 'Ortaokula Hazırlık', statSub: 'Tam müfredat hakimiyeti'
  },
  5: {
    stage: 'ortaokul',
    badge: '5. SINIF · ORTAOKUL',
    title: 'Ortaokul Temposuna Güçlü Başlangıç',
    description: 'Çoklu branş sistemine kolay adaptasyon, düzenli etüt alışkanlığı ve yazılılara eksiksiz hazırlık sağlıyoruz.',
    features: ['Yazılı öncesi tekrar kampları', 'Tüm branşlarda ödev takibi', 'Paragraf & okuduğunu anlama', 'Temel problem stratejileri'],
    chips: ['Branş Etütleri', 'Yazılı Kampı', 'Aylık Deneme'],
    rate: 96, statTitle: 'Yazılı & Deneme Takibi', statSub: 'Öğretmen geri bildirimi'
  },
  6: {
    stage: 'ortaokul',
    badge: '6. SINIF · ORTAOKUL',
    title: 'Disiplinli Çalışma & Net Artışı',
    description: 'Soyut düşünme ve yeni nesil soru çözüm becerilerini güçlendirerek öğrencimizin sınav özgüvenini zirveye taşıyoruz.',
    features: ['Konu tarama & HTS sınavları', 'Yeni nesil matematik atölyesi', 'Fen & Sosyal pekiştirme', 'İngilizce gramer & okuma'],
    chips: ['Yeni Nesil Soru', 'Soru Çözüm Saati', 'Rehberlik'],
    rate: 96, statTitle: 'Beceri Gelişim Oranı', statSub: 'Kişiye özel etüt planı'
  },
  7: {
    stage: 'ortaokul',
    badge: '7. SINIF · ORTAOKUL',
    title: 'LGS Temelini Sağlamlaştırma',
    description: 'LGS öncesi en kritik yılda tüm temel eksikleri kapatıyor, düzenli denemeler ve çalışma disipliniyle 8. sınıfa hazırlıyoruz.',
    features: ['Erken LGS deneme takvimi', 'Türkçe paragraf rutinleri', 'Matematik & Fen kampı', 'Eksik konu kapatma etütleri'],
    chips: ['LGS Ön Hazırlık', 'Butik Grup', 'Özel Ders Opsiyonu'],
    rate: 97, statTitle: 'LGS Altyapı Gücü', statSub: 'Konu bazlı karne'
  },
  8: {
    stage: 'ortaokul',
    badge: '8. SINIF · LGS HAZIRLIK',
    title: 'Hedefe Kilitlenen LGS Programı',
    description: 'Uzman eğitim ekibimiz koordinasyonunda sıkı deneme takvimi, birebir soru çözümü ve güçlü moral-motivasyon desteğiyle hayallerindeki liseye!',
    features: ['Düzenli Türkiye geneli denemeler', 'Birebir yanlış soru analizi', 'Hafta sonu LGS kampları', 'Saat/gün fark etmeksizin ilgi'],
    chips: ['LGS Deneme Kampı', 'Birebir Koçluk', '7 Gün Destek'],
    rate: 99, statTitle: 'LGS Hedef Takibi', statSub: 'Düzenli net artışı'
  }
};

export const SUBJECT_DATA = {
  turkce: {
    title: 'TÜRKÇE',
    color: 'bg-crimson',
    teacher: 'Türkçe Zümresi',
    summary: 'İlkokulda akıcı okuma ve dil sevgisi; ortaokul ve LGS’de paragraf hızı ve sözel mantık hakimiyeti.',
    items: [
      'Okuma-anlama ve paragraf çözüm teknikleri',
      'Dil bilgisi ve yazım-noktalama pekiştirme',
      'Sözel mantık ve yeni nesil metin soruları',
      'Yazılı ve deneme öncesi yoğun tekrar'
    ]
  },
  matematik: {
    title: 'MATEMATİK',
    color: 'bg-blue',
    teacher: 'Matematik Zümresi',
    summary: '1. sınıftan LGS’ye sayıları sevdiren, mantık ve yeni nesil problem çözme gücünü inşa eden program.',
    items: [
      'Somut örneklerle kalıcı kavram öğretimi',
      'Dört işlem hızı ve zihin egzersizleri',
      'LGS tarzı yeni nesil problem çözüm teknikleri',
      'HTS & deneme sonrası birebir eksik kapatma'
    ]
  },
  ingilizce: {
    title: 'İNGİLİZCE',
    color: 'bg-green',
    teacher: 'İngilizce Zümresi',
    summary: 'Oyunlar, diyaloglar ve LGS kelime kamplarıyla erken yaşta kalıcı yabancı dil temeli.',
    items: [
      'Kelime hazinesi ve dinleme etkinlikleri',
      'Günlük konuşma ve telaffuz çalışmaları',
      'Okul müfredatına birebir paralel ödev desteği',
      'LGS İngilizce soru pratiği ve metin analizi'
    ]
  },
  sosyal: {
    title: 'SOSYAL & İNKILAP',
    color: 'bg-orange',
    teacher: 'Sosyal Bilgiler Zümresi',
    summary: 'Çevresini, tarihini ve kültürünü tanıyan; LGS İnkılap Tarihi’nde tam puan hedefleyen öğrenciler.',
    items: [
      'Harita, yön ve çevre okuryazarlığı',
      'Hikâyeleştirilmiş konu anlatımları',
      'LGS T.C. İnkılap Tarihi ve Atatürkçülük hazırlığı',
      'Sınav öncesi pratik kavram özetleri'
    ]
  },
  fen: {
    title: 'FEN BİLİMLERİ',
    color: 'bg-purple',
    teacher: 'Fen Bilimleri Zümresi',
    summary: 'Merak uyandıran gözlem, deney ve yorum gücüyle bilimi yaşayarak öğrenme.',
    items: [
      'Günlük yaşamdan örneklerle konu pekiştirme',
      'Deney ve gözlem tabanlı kavram öğretimi',
      'Grafik, tablo ve veri okuma çalışmaları',
      'LGS Fen Bilimleri soru çözüm kampları'
    ]
  }
};

export const REVIEWS_LIST = [
  {
    avatar: 'B',
    name: 'Büşra Doğan',
    role: 'Veli · Google Yorumu',
    tag: '3 Yıllık Veli',
    categories: ['ortaokul', 'kadro'],
    text: '“5 ve 6. sınıf 2 öğrencim 3 yıldır yaz okulu ve kursa gidiyor. Çok memnunuz, tüm emekler için teşekkür ederiz. Bölgenin en iyi kurs merkezi net.”'
  },
  {
    avatar: 'R',
    name: 'Reyhan Erünlü',
    role: 'LGS Velisi · Google Yorumu',
    tag: 'LGS Süreci',
    categories: ['lgs', 'kadro'],
    text: '“Çözüm odaklı şahane bir kurum. Oğlumun LGS sürecinde saat gün fark etmeksizin ilgilendiler. Hiç düşünmeden evlatlarınızı emanet edebilirsiniz.”'
  },
  {
    avatar: 'A',
    name: 'Ahmet Dundar',
    role: 'Google Yorumu',
    tag: 'Güvenilir Kurum',
    categories: ['ortaokul', 'kadro'],
    text: '“Ankara’da gitmediğim yer kalmadı. Burası hem güvenilir hem de işinde çok iyiler, içim artık çok rahat. Dersleri çok iyi anlatıyorlar.”'
  },
  {
    avatar: 'F',
    name: 'Firdevs Tez',
    role: 'LGS Öğrencisi · Google Yorumu',
    tag: 'Net Artışı',
    categories: ['lgs'],
    text: '“2 yıldır Altınçınar kursa geliyorum, LGS öğrencisiyim, netlerim çok arttı. Emeği geçen herkese çok teşekkür ederim.”'
  },
  {
    avatar: 'B',
    name: 'Burak',
    role: 'Google Yorumu',
    tag: 'Tavsiye',
    categories: ['kadro'],
    text: '“İşinde çok deneyimli ve ilgili bir kurum. Çok memnunuz, herkese gönül rahatlığıyla tavsiye ediyoruz.”'
  },
  {
    avatar: 'V',
    name: 'Subayevleri Velisi',
    role: 'İlkokul & Ortaokul',
    tag: 'Ödev & Servis',
    categories: ['ortaokul', 'lgs'],
    text: '“Ödev takibi, yemek ve güvenli servis sayesinde evdeki ödev stresimiz tamamen bitti. Öğretmenlerin ilgisi ve düzenli veli geri bildirimleri harika.”'
  }
];

export const FAQ_LIST = [
  {
    q: 'Hangi sınıf düzeylerini kabul ediyorsunuz?',
    a: '1, 2, 3, 4. sınıf (İlkokul) ve 5, 6, 7, 8. sınıf (Ortaokul & LGS Hazırlık) öğrencilerine yönelik etüt, ödev yaptırma, konu tamamlama, butik sınıf ve birebir özel ders programlarımız bulunmaktadır.'
  },
  {
    q: 'Sınıflar kaç kişilik oluyor?',
    a: 'Az kişilik, seviyeye göre oluşturulmuş butik gruplarda eğitim veriyoruz. Böylece her öğrencimiz derse aktif katılır ve eksikleri öğretmenlerimiz tarafından anında fark edilir.'
  },
  {
    q: 'Yemek ve servis hizmeti nasıl işliyor?',
    a: 'Öğrencilerimiz okul çıkışında güvenli ve hostesli servis araçlarımızla kurumumuza ulaşır, günlük taze ve dengeli yemek hizmetimizden yararlandıktan sonra öğretmen eşliğinde ödev ve etüt programına başlar.'
  },
  {
    q: 'Yemek ve servis hizmeti sunuyor musunuz?',
    a: 'Evet! Sağlıklı günlük yemek ve güvenli, hostesli servis imkanı sunuyoruz. Güzergâh ve detaylar için 0501 226 21 25 numaramızı arayabilirsiniz.'
  },
  {
    q: 'Hafta sonu da açık mısınız?',
    a: 'Evet, haftanın 7 günü açığız: Pazartesi–Cuma 09:00–19:30, Cumartesi 10:00–17:00 ve Pazar 10:00–17:30.'
  },
  {
    q: 'Kurumunuzun tam adresi ve telefon numarası nedir?',
    a: 'Kavacık Subayevleri Mah. Şht. Makbule Sk. No:47, 06135 Keçiören / Ankara (Plus Code: XV89+H3). Telefon ve WhatsApp: 0501 226 21 25.'
  }
];

export const SCHEMA_ORG_JSON = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE.name,
  alternateName: SITE.officialName,
  description: 'Ankara Keçiören Subayevleri’nde 1–8. sınıf İlkokul, Ortaokul, LGS Hazırlık, Birebir Özel Ders, Butik Gruplar, Ödev Yaptırma, Yemek ve Servis hizmetleri.',
  telephone: '+90-501-226-21-25',
  logo: '/assets/altincinar-logo.png',
  image: '/assets/og-banner.png',
  keywords: GLOBAL_KEYWORDS.join(', '),
  areaServed: [
    'Keçiören',
    'Subayevleri',
    'Kavacık Subayevleri',
    'Aydınlıkevler',
    'Hasköy',
    'Kalaba',
    'Etlik',
    'Ankara'
  ],
  knowsAbout: [
    'LGS Hazırlık',
    'İlkokul Etüt ve Ödev Yaptırma',
    'Ortaokul Konu Tamamlama',
    'Birebir Özel Ders',
    'HTS Deneme Sınavları',
    'Öğrenci Rehberliği ve Koçluk'
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kavacık Subayevleri Mah. Şht. Makbule Sk. No:47',
    addressLocality: 'Keçiören',
    addressRegion: 'Ankara',
    postalCode: '06135',
    addressCountry: 'TR'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 39.966438,
    longitude: 32.867687
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '33',
    bestRating: '5',
    worstRating: '1'
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:00', closes: '17:30' }
  ]
};

export function getAnkaraOpenStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Istanbul',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const mins = Number(map.hour) * 60 + Number(map.minute);
  let open = 9 * 60;
  let close = 19 * 60 + 30;
  if (map.weekday === 'Sat') { open = 10 * 60; close = 17 * 60; }
  else if (map.weekday === 'Sun') { open = 10 * 60; close = 17 * 60 + 30; }

  const isOpen = mins >= open && mins < close;
  return {
    isOpen,
    label: isOpen ? 'Şu An Açık · Keçiören' : 'Kapalı · Keçiören',
    timeZone: 'Europe/Istanbul'
  };
}

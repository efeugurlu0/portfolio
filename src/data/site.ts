// Sitedeki tüm içerik burada. Değiştirdiğin her şey hem sayfaya hem terminale yansır.

export const site = {
  name: 'Efe Uğurlu',
  handle: 'efe',
  host: 'portfolio',
  title: 'Siber Güvenlik · Bug Bounty',
  intro: 'Bilgisayar mühendisliği öğrencisiyim.',
  tagline:
    'Web uygulamalarının yetkilendirme sınırlarını inceliyor, bu işi hızlandıran kendi araçlarımı yazıyorum.',
  location: 'Türkiye',
  // E-posta botlardan korunmak için düz metin olarak hiçbir yerde durmaz:
  // ters çevrilip base64 kodlanır, sadece ziyaretçi "göster"e tıklayınca tarayıcıda çözülür.
  // Yeni adres için: python -c "import base64;print(base64.b64encode('adres@ornek.com'[::-1].encode()).decode())"
  emailEnc: 'bW9jLmxpYW1nQDY2NjAudWxydWd1ZWZl',
  resumeUrl: '',             // TODO: CV PDF linki (boş bırakırsan düğme gizlenir)
};

export const socials = [
  { label: 'GitHub', url: 'https://github.com/efeugurlu0' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/efe-u%C4%9Furlu-072728324/' },
];

export type Project = {
  slug: string;
  name: string;
  summary: string;
  tags: string[];
  year: string;
  url?: string;
  status?: string;
  hue: number; // kart görselinin rengi (0-360)
};

export const projects: Project[] = [
  {
    slug: 'trafficdiff',
    name: 'TrafficDiff',
    summary:
      'Farklı rollerdeki hesapların (admin / üye / misafir) HAR veya Burp trafiğini karşılaştırıp yetkilendirme sınırlarındaki farkları çıkaran yerel CLI. Hassas veriler saklanmadan önce maskelenir; analiz tamamen pasif çalışır.',
    tags: ['Python', 'CLI', 'Playwright', 'AuthZ'],
    year: '2026',
    url: 'https://github.com/efeugurlu0/trafficdiff',
    status: 'v1.3.0',
    hue: 160,
  },
  {
    slug: 'taragay',
    name: 'Taragay · TEKNOFEST Su Altı Roket',
    summary:
      'TEKNOFEST Su Altı Roket Yarışması için çalışan Taragay takımında yazılım tarafından sorumluyum; roketin STM32 tabanlı gömülü yazılımını geliştiriyorum.',
    tags: ['TEKNOFEST', 'STM32', 'Gömülü Yazılım', 'Takım Çalışması'],
    year: '2026',
    status: 'devam ediyor',
    hue: 205,
  },
  {
    slug: 'bug-bounty',
    name: 'Bug Bounty Çalışmaları',
    summary:
      'Bugcrowd, HackerOne ve Intigriti programlarında yetkilendirme (IDOR/BFLA), iş mantığı ve çok kiracılı izolasyon testleri. Yalnızca kapsam içi hedefler ve kendi test hesaplarım.',
    tags: ['Web Güvenliği', 'Burp Suite', 'IDOR', 'İş Mantığı'],
    year: '2026',
    status: 'aktif',
    hue: 330,
  },
];

export type Cert = { name: string; issuer: string; date: string; url?: string };

export const certifications: Cert[] = [
  {
    name: 'Cyber Verification Program — Defense Access (onaylı araştırmacı)',
    issuer: 'Anthropic',
    date: 'Ara 2026',
  },
  {
    name: 'IBM ile Kodluyoruz: CyberStart 2.0 – İleri Seviye',
    issuer: 'Kodluyoruz',
    date: 'Ara 2026',
    url: 'https://verified.sertifier.com/tr/verify/67631368737511/',
  },
  {
    name: 'Claude Academy: Claude 101',
    issuer: 'Anthropic',
    date: 'Kas 2026',
    url: 'https://academy.claude.com/verify/fe4983abba2b22346fa3f15771b80475',
  },
  {
    name: 'CyberStart 2.0 İleri Seviye (öğrenme planı)',
    issuer: 'IBM SkillsBuild',
    date: 'Eki 2026',
  },
  {
    name: 'Governance, Risk, Compliance, and Data Privacy',
    issuer: 'IBM SkillsBuild',
    date: 'Eki 2026',
    url: 'https://www.credly.com/badges/19396fea-923d-438a-95cb-191937319e42',
  },
  {
    name: 'Getting Started with Threat Intelligence and Hunting',
    issuer: 'IBM SkillsBuild',
    date: 'Eki 2026',
    url: 'https://www.credly.com/badges/0f1d0da3-72eb-4abb-82ce-acd197727160',
  },
  {
    name: 'Enterprise Security in Practice',
    issuer: 'IBM SkillsBuild',
    date: 'Eki 2026',
    url: 'https://www.credly.com/badges/13d36a23-0a0a-4ccc-8896-16b1207ee624',
  },
  { name: 'Siber Güvenlikte Linux İşletim Sistemleri', issuer: 'BTK Akademi', date: 'Tem 2026' },
  { name: 'Siber Güvenliğe Giriş', issuer: 'BTK Akademi', date: 'Haz 2026' },
];

export const community = [
  { name: 'Taragay', role: 'Yazılım sorumlusu', note: 'TEKNOFEST Su Altı Roket Yarışması' },
];

// Boş bırakırsan "Eğitim" bölümü sayfada gösterilmez.
export const education: { school: string; degree: string; period: string; note?: string }[] = [
  {
    school: 'Yalova Üniversitesi',
    degree: 'Bilgisayar Mühendisliği, Lisans',
    period: '2024 – devam ediyor',
  },
];

export const interests = [
  {
    level: '01',
    title: 'Temeller',
    items: ['Linux', 'Ağ temelleri', 'HTTP'],
    note: 'BTK Akademi eğitimleriyle Linux ve siber güvenliğin temellerine girdim.',
  },
  {
    level: '02',
    title: 'Kurumsal güvenlik',
    items: ['Tehdit istihbaratı', 'Threat hunting', 'GRC', 'Veri gizliliği'],
    note: 'IBM SkillsBuild / CyberStart 2.0 ile güvenliğin kurum tarafını öğrendim.',
  },
  {
    level: '03',
    title: 'Web uygulama güvenliği',
    items: ['IDOR / BFLA', 'İş mantığı hataları', 'OAuth', 'API testleri'],
    note: 'Bug bounty programlarında gerçek uygulamalar üzerinde pratik yapıyorum.',
  },
  {
    level: '04',
    title: 'Şu anki odak',
    items: ['Güvenlik araçları geliştirme', 'Yapay zekâ destekli analiz', 'Otomasyon'],
    note: 'Tekrar eden test işlerini TrafficDiff gibi araçlarla otomatikleştiriyorum.',
  },
];

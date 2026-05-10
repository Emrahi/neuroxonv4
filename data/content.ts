import {
  Brain,
  Zap,
  Focus,
  Shield,
  Scale,
  Heart,
  Scan,
  Settings,
  ShieldCheck,
  BarChart3,
  Crown,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "Neuroxon Institute",
  tagline: "Kurumsal Beyin Sağlığı & Nöroperformans",
  description:
    "NEUROXON, kurumsal performansı klasik danışmanlık çerçevesinin dışına taşıyan, tıbbi temelli bir nörobilim yapısıdır.",
};

export const whoWeAre = {
  title: "Kimiz Biz? Kim Değiliz?",
  subtitle: "Medical Authority",
  notUs: [
    "Biz koçluk yapmayız.",
    "Psikolojik destek hizmeti vermeyiz.",
    "Çalışanlara psikolog ya da diyetisyen seansı satmayız. (Aslında yapıyoruz da asıl işimiz o değil).",
  ],
  whatWeAre: [
    "Klinik temelli, ölçülebilir, biyolojik performans optimizasyonu.",
    "Biz LinkedIn diliyle değil, tıp diliyle konuşuruz.",
    "Biz çalışanların iyilik hali ya da motivasyonunu artırmak demeyiz; 'Prefrontal korteksi optimize etmek, kurumsal karar vericilerin bilişsel kapasitesini medikal düzeyde korumak' deriz.",
    "Karar yorgunluğunu ve çözümlerini nörobiyolojik modelle anlatırız.",
    "Dopamin ekonomisi üzerinden liderlik anlatırız.",
    "Kortizol eğrisi üzerinden performans anlatırız.",
  ],
  summary:
    "Biz özünde bir 'Corporate Brain Health & Neuroperformance Clinic' yapısıyız. Örnek vermek gerekirse; çalışan bir annenin evinde çocuğuyla yaşadığı zorlukları çözdüğünüzde, bu annenin beyin performansına yansır. İşte biz bu toplantıya bir çocuk doktoru ve çocuk psikiyatristini bir arada getirebilen bir yapıyız.",
};

export const medicalAuthority = {
  title: "En Büyük Ayrışmamız: Medical Authority Olmamız",
  description:
    "Piyasadaki diğer firmalar anket yapar, NPS ölçer, atölye yapar.",
  whatWeDo: [
    "Klinik tarama yaparız.",
    "HPA aksını konuşuruz.",
    "İnflamasyonu, insülin direncini, kortizol paternini anlatırız.",
    "Doktorlar ve yardımcı sağlık personelleri (Fizyoterapist, Klinik Psikolog, Uzman Diyetisyen) uzmanlık alanlarında doğrudan tıbbi çözümler sunar.",
  ],
  quote:
    "Birlikte çalıştığımız şirketlerin düşüncesi hep şöyledir: 'Bunu koç yapamaz. Bu medikal bir yapı.'",
};

export const targetAudience = {
  title: "Hedef Kitlemiz",
  subtitle: "Kime Hizmet Veriyoruz?",
  segments: [
    "C-level yöneticiler",
    "Üst düzey yöneticiler",
    "Yüksek bilişsel yük altındaki ekipler",
    "Kritik karar mekanizmalarını yönetenler",
    "Sektöre spesifik sorun yaşayan gruplar",
  ],
  summary: "Executive Brain Risk Management yapıyoruz.",
};

export const mindProtocol = {
  title: "M.I.N.D. Protocol",
  fullName: "Mental & Institutional Neuro-architecture Design",
  description:
    "Kurumsal dünyada performansı yeniden tanımlar. M.I.N.D., insan biyolojisi ile organizasyonel yapıyı tek bir mimari altında birleştirir; ölçümle başlar, sistem tasarımıyla derinleşir ve sürdürülebilir performans optimizasyonuyla tamamlanır.",
  features: [
    {
      title: "Ölçümle Başlar",
      description: "Biyolojik verilerle kurumsal performansı量化laştırır.",
    },
    {
      title: "Sistem Tasarımıyla Derinleşir",
      description:
        "Organizasyonel yapıyı insan biyolojisi ile uyumlu hale getirir.",
    },
    {
      title: "Sürdürülebilir Optimizasyon",
      description:
        "Uzun vadeli performans stabilizasyonu sağlar.",
    },
  ],
};

export interface Pillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  subModules: string[];
  output: string;
}

export const fivePillars: Pillar[] = [
  {
    id: "neuroscan",
    number: "01",
    title: "NEUROSCAN",
    subtitle: "Tanı & Risk Haritalama Katmanı",
    icon: Scan,
    color: "#6366f1",
    subModules: [
      "Kurumsal NöroRisk Analizi",
      "Departman Bazlı Bilişsel Yük Haritası",
      "Uyku & Metabolik Risk Dağılımı",
      "Yönetici Nöroendokrin Tarama",
      "Vardiya Uyum Analizi",
      "Karar Yorgunluğu Skoru",
    ],
    output:
      "Yönetim Kurulu Sunum Dosyası, Risk Heatmap, Kurumsal Beyin Sermayesi Skoru",
  },
  {
    id: "neurodesign",
    number: "02",
    title: "NEURODESIGN",
    subtitle: "Organizasyonel Biyoloji Tasarımı",
    icon: Settings,
    color: "#8b5cf6",
    subModules: [
      "Toplantı Saatlerinin Sirkadiyen Optimizasyonu",
      "Kritik Karar Saatleri Tasarımı",
      "Vardiya Biyolojik Uyum Modeli",
      "Ofis Işık/Uyaran Düzeni",
      "Dijital Yük Azaltma",
      "Bilişsel Rol Yapılandırması",
    ],
    output:
      "Kurumsal Çalışma Ritmi Rehberi, Bilişsel Sürdürülebilirlik Planı",
  },
  {
    id: "neuroprotect",
    number: "03",
    title: "NEUROPROTECT",
    subtitle: "Risk Azaltma & Önleyici Protokoller",
    icon: ShieldCheck,
    color: "#06b6d4",
    subModules: [
      "Tükenmişlik Erken Uyarı Sistemi",
      "Executive Koruma Protokolü",
      "Metabolik Risk Müdahale Planı",
      "Uyku Restorasyon Programı",
      "Yüksek Stres Departman Protokolü",
      "Kriz Dönemi Kortizol Yönetimi",
    ],
    output: "Devamsızlık Azaltım Planı, Performans Stabilizasyon Raporu",
  },
  {
    id: "neurocapital",
    number: "04",
    title: "NEUROCAPITAL",
    subtitle: "Beyin Sermayesi Ölçüm & Raporlama",
    icon: BarChart3,
    color: "#a855f7",
    subModules: [
      "Cognitive Capital Index",
      "Organizational Brain Sustainability Score",
      "Yönetici Dayanıklılık Endeksi",
      "Bilişsel Risk Trend Analizi",
      "Sektörel Benchmarking",
    ],
    output:
      "Yıllık Kurumsal Beyin Sağlığı Raporu, Trend & Risk Öngörüleri",
  },
  {
    id: "neuroexecutive",
    number: "05",
    title: "NEUROEXECUTIVE",
    subtitle: "C-Level & Kritik Rol Özel Alanı",
    icon: Crown,
    color: "#ec4899",
    subModules: [
      "C-Level Nöroendokrin Profil",
      "Kriz Liderliği Nörofizyolojisi",
      "Stratejik Düşünme Enerji Optimizasyonu",
      "Hormonal Performans Analizi",
      "Executive Uyku & Biliş Laboratuvarı",
      "6 Aylık Yönetici Koruma Protokolü",
    ],
    output: "Executive Koruma Raporu, Liderlik Dayanıklılık Endeksi",
  },
];

export interface IndividualLayer {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  description: string;
  trainings: string[];
}

export const individualLayers: IndividualLayer[] = [
  {
    id: "neuroenergy",
    title: "NeuroEnergy",
    icon: Zap,
    color: "#f59e0b",
    description:
      "Gün içindeki performansın temeli zihinsel kapasiteden önce fizyolojik enerjidir. Amacımız enerji dalgalanmalarını ortadan kaldırmaktır.",
    trainings: [
      "Yorgunluğun Nöroendokrin Temeli",
      "Sabah Kalkamama",
      "İnslüin Direnci",
      "Beyin için Glukoz Stabilitesi",
    ],
  },
  {
    id: "neurofocus",
    title: "NeuroFocus",
    icon: Focus,
    color: "#3b82f6",
    description:
      "Modern iş hayatındaki bilişsel parçalanmayı engeller. Odaklanma ve karar verme kapasitesini artırır.",
    trainings: [
      "Prefrontal Korteks",
      "Multitasking Bedeli",
      "Dopamin Tükenmesi",
      "Dijital Dağınıklık",
      "ADHD Özellikleri",
      "Karar Yorgunluğu",
    ],
  },
  {
    id: "neuroresilience",
    title: "NeuroResilience",
    icon: Shield,
    color: "#10b981",
    description:
      "Stresin biyolojik etkilerini yöneterek bireyin zihinsel dayanıklılığını artırır. Stabil bir performans yapısı oluşturur.",
    trainings: [
      "Tükenmişlik ve Kortizol",
      "Sessiz Tükenmişlik",
      "HPA Aksı",
      "Stresin Bağırsak-Beyin Etkisi",
    ],
  },
  {
    id: "neurobalance",
    title: "NeuroBalance",
    icon: Scale,
    color: "#8b5cf6",
    description:
      "Yaşa, cinsiyete ve yaşam evresine bağlı biyolojik ve hormonal değişimleri dikkate alarak performansı optimize eder.",
    trainings: [
      "Kadın (PMS, Perimenopoz)",
      "Doğum Sonrası",
      "Erkek (Testosteron, 40+ değişim)",
      "Genç Profesyoneller",
    ],
  },
  {
    id: "neurolife",
    title: "NeuroLife",
    icon: Heart,
    color: "#ec4899",
    description:
      "Performansın arka planını güçlendirir. Uyku, duygusal denge ve uzun vadeli beyin sağlığı hedeflenir.",
    trainings: [
      "Uyku Kalitesi",
      "Mavi Işık",
      "Melatonin",
      "Ekip Bağlanması (Oksitosin)",
      "İşte Anlam ve Ödül Sistemi",
    ],
  },
];

export const visionMission = {
  title: "Vizyon & Misyon",
  manifesto: "Türkiye'de kurumsal beyin sağlığı neden yanlış yönetiliyor?",
  description:
    "Tüm enerjimizi bu sorunun liyakatini sağlamaya yönlendiririz. Bu bizim manifestomuzdur.",
};

export const protocols = {
  title: "Ne Sunuyoruz?",
  subtitle: "'Program' değil, 'Protokol'",
  description:
    "Bu bir wellness programı değil, Neuroxon Executive Protocol™️ adı altında oluşturduğumuz derinlikli bir yapıdır:",
  items: [
    {
      name: "NeuroCheck",
      description: "Bilişsel + biyolojik tarama",
    },
    {
      name: "NeuroOptimizasyon",
      description: "Kişiye özel müdahale",
    },
    {
      name: "NeuroShield",
      description: "Tükenmişlik önleme stratejisi",
    },
    {
      name: "NeuroParent",
      description: "Çalışan anne-baba özel modülü (çocuk endokrinolojisi dahil)",
    },
  ],
  note: "Tüm başlıklarımız multidisipliner tıbbi bir protokoldür.",
};

"use client";

import Image from "next/image";

const footerLinks = {
  solutions: [
    { label: "NeuroScan", href: "#pillars" },
    { label: "NeuroDesign", href: "#pillars" },
    { label: "NeuroProtect", href: "#pillars" },
    { label: "NeuroCapital", href: "#pillars" },
    { label: "NeuroExecutive", href: "#pillars" },
  ],
  company: [
    { label: "Hakkımızda", href: "#who-we-are" },
    { label: "M.I.N.D. Protocol", href: "#mind-protocol" },
    { label: "Kariyer", href: "#" },
    { label: "Blog", href: "#" },
  ],
  support: [
    { label: "İletişim", href: "#contact" },
    { label: "SSS", href: "#" },
    { label: "Gizlilik Politikası", href: "#" },
    { label: "Kullanım Şartları", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] to-[#080c16]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.avif"
                alt="Neuroxon Institute"
                width={36}
                height={36}
              />
              <span className="text-xl font-bold text-white">Neuroxon</span>
            </a>
            <p className="text-sm text-slate-500 leading-relaxed">
              Kurumsal beyin sağlığını yeniden tanılayan tıbbi temelli nörobilim yapısı.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">
              Çözümler
            </h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">
              Şirket
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">
              Destek
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} Neuroxon Institute. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-slate-600">
            Medical Authority ile Kurumsal Beyin Sağlığı
          </p>
        </div>
      </div>
    </footer>
  );
}

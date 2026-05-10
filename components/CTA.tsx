"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function CTA() {
  return (
    <section id="contact" className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0e1428] to-[#0a0e1a]" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[300px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <AnimatedSection className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-slate-400">Ücretsiz Danışmanlık</span>
          </div>

          {/* Heading */}
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-6 leading-tight">
            Kurumsal Beyin
            <br />
            <span className="text-gradient">Sermayenizi Ölçün</span>
          </h2>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Şirketinizin nöroperformans potansiyelini keşfedin. Uzman ekibimiz, 
            kurumsal yapınıza özel çözümler için sizinle iletişime geçsin.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="mailto:info@neuroxon.com"
              className="group px-8 py-4 rounded-md bg-indigo-500 text-white font-semibold hover:bg-indigo-400 transition-all flex items-center justify-center gap-2 glow-indigo"
            >
              <Mail className="w-5 h-5" />
              İletişime Geçin
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+90XXXXXXXXXX"
              className="px-8 py-4 rounded-md glass-strong text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Hemen Arayın
            </a>
          </div>

          {/* Contact info */}
          <div className="glass rounded-lg p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-indigo-500/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">E-posta</p>
                  <p className="text-slate-300">info@neuroxon.com</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-cyan-500/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Telefon</p>
                  <p className="text-slate-300">+90 (XXX) XXX XX XX</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-purple-500/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Konum</p>
                  <p className="text-slate-300">İstanbul, Türkiye</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

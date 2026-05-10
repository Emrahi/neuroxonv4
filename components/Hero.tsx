"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Image from "next/image";

const particles = [
  { left: "12%", top: "20%", delay: 0, duration: 5 },
  { left: "85%", top: "15%", delay: 0.5, duration: 6 },
  { left: "45%", top: "75%", delay: 1, duration: 4 },
  { left: "70%", top: "60%", delay: 1.5, duration: 7 },
  { left: "25%", top: "85%", delay: 0.3, duration: 5.5 },
  { left: "90%", top: "40%", delay: 0.8, duration: 4.5 },
  { left: "55%", top: "30%", delay: 1.2, duration: 6.5 },
  { left: "10%", top: "55%", delay: 0.7, duration: 5 },
  { left: "75%", top: "90%", delay: 1.8, duration: 4 },
  { left: "35%", top: "10%", delay: 0.2, duration: 7 },
  { left: "60%", top: "50%", delay: 1.4, duration: 5.5 },
  { left: "20%", top: "45%", delay: 0.6, duration: 6 },
  { left: "95%", top: "70%", delay: 1.1, duration: 4.5 },
  { left: "40%", top: "95%", delay: 0.9, duration: 5 },
  { left: "5%", top: "35%", delay: 1.6, duration: 6.5 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/beyin.jpeg"
          alt="Brain background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#0a0e1a]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-transparent to-[#0a0e1a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/50 via-transparent to-[#0a0e1a]/50" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-indigo-400/30 rounded-full"
            style={{ left: p.left, top: p.top }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass mb-8"
        >
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-sm text-slate-400">Tıbbi Temelli Nörobilim Yapısı</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-10"
        >
          <span className="text-white">GELECEĞİN</span>
          <br />
          <span className="text-gradient font-black">KURUMSAL</span>
          <br />
          <span className="text-white">BEYİN SAĞLIĞI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-14 leading-relaxed font-light"
        >
          Şirketleri yalnızca organizasyon olarak değil, ölçülebilir,
          tasarlanabilir ve yönetilebilir bir beyin sistemi olarak ele alıyoruz.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#pillars"
            className="group px-10 py-5 rounded-md bg-indigo-500 text-white font-semibold text-lg hover:bg-indigo-400 transition-all shadow-lg shadow-indigo-500/20"
          >
            Çözümlerimizi Keşfedin
          </a>
          <a
            href="#contact"
            className="px-10 py-5 rounded-md glass-strong text-white font-semibold text-lg hover:bg-white/[0.08] transition-all"
          >
            İletişime Geçin
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown className="w-5 h-5 text-slate-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

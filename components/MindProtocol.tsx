"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Layers, TrendingUp } from "lucide-react";
import { mindProtocol } from "@/data/content";
import Image from "next/image";

const icons = [Brain, Layers, TrendingUp];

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

export default function MindProtocol() {
  return (
    <section id="mind-protocol" className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0e1428] to-[#0a0e1a]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[200px]" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass mb-6">
            <Brain className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-400 font-medium">
              {mindProtocol.fullName}
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-6">
            {mindProtocol.title}
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {mindProtocol.description}
          </p>
        </AnimatedSection>

        {/* Protocol visual */}
        <AnimatedSection>
          <div className="relative">
            {/* Connection lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border border-white/[0.04] animate-spin-slow" />
              <div className="absolute w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full border border-white/[0.06] animate-spin-slow-reverse" />
            </div>

            {/* Center logo */}
            <div className="relative flex items-center justify-center py-20">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg glass-strong flex items-center justify-center glow-indigo overflow-hidden">
                <Image
                  src="/logo.avif"
                  alt="Neuroxon"
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Feature cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {mindProtocol.features.map((feature, i) => {
                const Icon = icons[i];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.2 }}
                    className="glass rounded-lg p-8 text-center hover:bg-white/[0.04] transition-all group"
                  >
                    <div className="w-14 h-14 rounded-lg bg-indigo-500/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-indigo-500/20 transition-colors">
                      <Icon className="w-7 h-7 text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* Protocol flow */}
        <AnimatedSection className="mt-20">
          <div className="glass rounded-lg p-8 md:p-12">
            <h3 className="text-xl font-semibold text-white mb-8 text-center">
              Protokol Akışı
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {[
                { step: "01", label: "Ölçümleme", desc: "Biyolojik veri toplama" },
                { step: "02", label: "Tasarım", desc: "Sistem mimarisi" },
                { step: "03", label: "Optimizasyon", desc: "Sürdürülebilir performans" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-3">
                      <span className="text-lg font-bold text-indigo-400">
                        {item.step}
                      </span>
                    </div>
                    <h4 className="text-white font-medium">{item.label}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                  {i < 2 && (
                    <div className="hidden md:block w-20 h-px bg-gradient-to-r from-indigo-500/30 to-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

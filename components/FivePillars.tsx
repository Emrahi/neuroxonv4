"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { fivePillars, type Pillar } from "@/data/content";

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

export default function FivePillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = fivePillars[activeIndex];
  const ActiveIcon = activePillar.icon;

  return (
    <section id="pillars" className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1225] to-[#0a0e1a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/3 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-sm text-cyan-400 font-medium tracking-wider uppercase mb-4 block">
            Kurumsal Ürün Mimarisi
          </span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
            5 Ana Kol
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Nörobilimi kurumsal yapının her katmanına entegre eden kapsamlı çözüm mimarisi
          </p>
        </AnimatedSection>

        {/* Tabs Card */}
        <AnimatedSection>
          <div className="glass rounded-lg overflow-hidden">
            <div className="flex flex-col md:flex-row min-h-[500px]">
              {/* Left sidebar - tab headers */}
              <div className="md:w-80 border-b md:border-b-0 md:border-r border-white/[0.06]">
                {fivePillars.map((pillar, i) => {
                  const Icon = pillar.icon;
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={pillar.id}
                      onClick={() => setActiveIndex(i)}
                      className={`w-full flex items-center gap-4 px-6 py-5 text-left transition-all border-l-2 ${
                        isActive
                          ? "bg-white/[0.04] border-l-indigo-500"
                          : "border-l-transparent hover:bg-white/[0.02]"
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-md flex items-center justify-center shrink-0 transition-colors"
                        style={{
                          backgroundColor: isActive ? `${pillar.color}20` : `${pillar.color}10`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5 transition-colors"
                          style={{ color: isActive ? pillar.color : `${pillar.color}80` }}
                        />
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 font-mono">{pillar.number}</span>
                        <h3
                          className={`text-sm font-bold tracking-wider uppercase transition-colors ${
                            isActive ? "text-white" : "text-slate-400"
                          }`}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right content */}
              <div className="flex-1 p-8 md:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <span className="text-sm text-slate-500 font-mono">{activePillar.number}</span>
                        <h3 className="text-3xl font-black tracking-tight text-white mt-1">
                          {activePillar.title}
                        </h3>
                        <p className="text-base text-slate-400 mt-2">{activePillar.subtitle}</p>
                      </div>
                      <div
                        className="w-14 h-14 rounded-md flex items-center justify-center"
                        style={{ backgroundColor: `${activePillar.color}15` }}
                      >
                        <ActiveIcon className="w-7 h-7" style={{ color: activePillar.color }} />
                      </div>
                    </div>

                    {/* Sub-modules */}
                    <div className="mb-8">
                      <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-bold">
                        Alt Modüller
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {activePillar.subModules.map((mod, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-3 rounded-md bg-white/[0.02] border border-white/[0.04]"
                          >
                            <div
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: activePillar.color }}
                            />
                            <span className="text-sm text-slate-300">{mod}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Output */}
                    <div className="p-5 rounded-md bg-white/[0.02] border border-white/[0.04]">
                      <h4 className="text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">
                        Çıktı
                      </h4>
                      <p className="text-sm text-slate-300">{activePillar.output}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

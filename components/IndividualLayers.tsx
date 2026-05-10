"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { individualLayers } from "@/data/content";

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

export default function IndividualLayers() {
  return (
    <section className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0e1428] to-[#0a0e1a]" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-cyan-500/3 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm text-emerald-400 font-medium tracking-wider uppercase mb-4 block">
            Bireysel Optimizasyon Katmanları
          </span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
            Neuroxon İnsan Ürün Mimarisi
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Bireyin biyolojik yapısını optimize eden 5 temel katman
          </p>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {individualLayers.map((layer, i) => {
            const Icon = layer.icon;
            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass rounded-lg p-8 hover:bg-white/[0.04] transition-all group"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${layer.color}15` }}
                >
                  <Icon className="w-7 h-7" style={{ color: layer.color }} />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {layer.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {layer.description}
                </p>

                {/* Trainings */}
                <div className="pt-6 border-t border-white/[0.06]">
                  <h4 className="text-xs uppercase tracking-wider text-slate-500 mb-3">
                    Eğitimler
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {layer.trainings.map((training, j) => (
                      <span
                        key={j}
                        className="px-3 py-1.5 text-xs rounded-md bg-white/[0.03] border border-white/[0.06] text-slate-400"
                      >
                        {training}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

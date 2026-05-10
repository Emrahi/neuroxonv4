"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { X, Check } from "lucide-react";
import { whoWeAre, medicalAuthority } from "@/data/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1220] to-[#0a0e1a]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <AnimatedSection className="text-center mb-20">
          <span className="text-sm text-indigo-400 font-medium tracking-wider uppercase mb-4 block">
            {whoWeAre.subtitle}
          </span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
            {whoWeAre.title}
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent mx-auto" />
        </AnimatedSection>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Kim Değiliz */}
          <AnimatedSection>
            <div className="glass rounded-lg p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-red-500/10 flex items-center justify-center">
                  <X className="w-4 h-4 text-red-400" />
                </span>
                Kim Değiliz
              </h3>
              <div className="space-y-4">
                {whoWeAre.notUs.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-400/60 mt-0.5 shrink-0" />
                    <p className="text-slate-400 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Kimiz */}
          <AnimatedSection>
            <div className="glass rounded-lg p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center">
                  <Check className="w-4 h-4 text-emerald-400" />
                </span>
                Bizim Alanımız
              </h3>
              <div className="space-y-4">
                {whoWeAre.whatWeAre.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-400/60 mt-0.5 shrink-0" />
                    <p className="text-slate-400 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Summary */}
        <AnimatedSection className="mb-20">
          <div className="glass-strong rounded-lg p-10 text-center max-w-3xl mx-auto">
            <p className="text-lg text-slate-300 leading-relaxed italic">
              &ldquo;{whoWeAre.summary}&rdquo;
            </p>
          </div>
        </AnimatedSection>

        {/* Medical Authority */}
        <AnimatedSection>
          <div className="glass rounded-lg p-8 md:p-12">
            <h3 className="text-2xl font-bold text-white mb-2">
              {medicalAuthority.title}
            </h3>
            <p className="text-slate-400 mb-8">
              {medicalAuthority.description}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {medicalAuthority.whatWeDo.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-md bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-indigo-400" />
                  </div>
                  <p className="text-slate-300">{item}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-md bg-indigo-500/5 border border-indigo-500/10">
              <p className="text-indigo-300 italic text-center">
                {medicalAuthority.quote}
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

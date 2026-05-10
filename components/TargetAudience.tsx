"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Target, Briefcase, Brain, Shield } from "lucide-react";
import { targetAudience, protocols } from "@/data/content";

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

const audienceIcons = [Briefcase, Users, Brain, Target, Shield];

export default function TargetAudience() {
  return (
    <section className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1220] to-[#0a0e1a]" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-500/3 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Target Audience */}
        <AnimatedSection className="mb-24">
          <div className="text-center mb-16">
            <span className="text-sm text-purple-400 font-medium tracking-wider uppercase mb-4 block">
              {targetAudience.subtitle}
            </span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
              {targetAudience.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {targetAudience.segments.map((segment, i) => {
              const Icon = audienceIcons[i] || Users;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass rounded-md p-6 flex items-center gap-4 hover:bg-white/[0.04] transition-all"
                >
                  <div className="w-10 h-10 rounded bg-purple-500/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <p className="text-slate-300 font-medium">{segment}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-md glass-strong">
              <Target className="w-5 h-5 text-indigo-400" />
              <span className="text-lg font-semibold text-white">
                {targetAudience.summary}
              </span>
            </div>
          </div>
        </AnimatedSection>

        {/* Protocols */}
        <AnimatedSection>
          <div className="glass rounded-lg p-8 md:p-12">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-black tracking-tight text-white mb-3">
                {protocols.title}
              </h3>
              <p className="text-lg text-indigo-400">{protocols.subtitle}</p>
              <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
                {protocols.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {protocols.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-6 rounded-md bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/20 transition-all"
                >
                  <h4 className="text-lg font-semibold text-indigo-400 mb-2">
                    {item.name}
                  </h4>
                  <p className="text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center p-4 rounded-md bg-indigo-500/5 border border-indigo-500/10">
              <p className="text-sm text-indigo-300">{protocols.note}</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

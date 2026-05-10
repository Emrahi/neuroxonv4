"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import { visionMission } from "@/data/content";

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

export default function VisionMission() {
  return (
    <section className="relative py-32 px-6">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a] via-[#0d1225] to-[#0a0e1a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/3 rounded-full blur-[250px]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <AnimatedSection className="text-center">
          {/* Quote icon */}
          <div className="w-16 h-16 rounded-lg bg-indigo-500/10 flex items-center justify-center mx-auto mb-8">
            <Quote className="w-8 h-8 text-indigo-400" />
          </div>

          {/* Main quote */}
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-8 leading-tight">
            &ldquo;{visionMission.manifesto}&rdquo;
          </h2>

          {/* Divider */}
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent mx-auto mb-8" />

          {/* Description */}
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            {visionMission.description}
          </p>

          {/* Badge */}
          <div className="mt-12 inline-flex items-center gap-2 px-6 py-3 rounded-md glass">
            <span className="text-sm text-indigo-400 font-medium">
              {visionMission.title}
            </span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

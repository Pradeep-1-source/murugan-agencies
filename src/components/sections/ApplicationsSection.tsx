"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { APPLICATIONS_LIST } from "@/lib/company";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ApplicationsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="applications"
      className="border-b border-steel-border bg-graphite-900/30 py-24 sm:py-32"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-steel-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Applications
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-silver-100 uppercase sm:text-5xl">
                BUILT FOR REAL-WORLD APPLICATIONS.
              </h2>
            </EditorialTextReveal>
          </div>
          <p className="text-sm leading-relaxed text-silver-400 lg:col-span-4">
            Supplying structural, carpentry, packaging, retail, and wholesale
            buyers anchored by our primary steel nail offering.
          </p>
        </div>

        {/* Hairline-Ruled Architectural Matrix (Zero Boxed SaaS Cards) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {APPLICATIONS_LIST.map((item, idx) => (
            <motion.div
              key={item.code}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group border-t border-steel-border pt-6 transition-colors hover:border-accent/70"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.18em] text-accent">
                  {item.code}
                </span>
                <span className="h-1 w-1 rounded-full bg-steel-border-strong transition-colors group-hover:bg-accent" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-silver-100">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-silver-400">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { LucideIcon, ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";

export interface ServiceFeatureCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface ServicePageShellProps {
  badge: string;
  titleLead: string;
  titleAccent: string;
  heroDescription: string;
  heroHeadingId: string;
  formBadge: string;
  formTitle: string;
  formSubtitle: string;
  formHeadingId: string;
  featuresBadge: string;
  featuresTitle: string;
  featuresSubtitle: string;
  featuresHeadingId: string;
  features: ServiceFeatureCard[];
  ctaTitle: string;
  ctaDescription: string;
  ctaHeadingId: string;
  children: ReactNode;
}

export function ServicePageShell({
  badge,
  titleLead,
  titleAccent,
  heroDescription,
  heroHeadingId,
  formBadge,
  formTitle,
  formSubtitle,
  formHeadingId,
  featuresBadge,
  featuresTitle,
  featuresSubtitle,
  featuresHeadingId,
  features,
  ctaTitle,
  ctaDescription,
  ctaHeadingId,
  children,
}: ServicePageShellProps) {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-10 lg:pb-12"
        style={{ background: "var(--background)" }}
        aria-labelledby={heroHeadingId}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow orb-gold" style={{ opacity: 0.14 }} />
          <div className="orb-glow orb-gold-2" style={{ opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-4 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">{badge}</span>
            </div>

            <h1
              id={heroHeadingId}
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-white"
            >
              {titleLead} <span className="gradient-gold-text">{titleAccent}</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              {heroDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby={formHeadingId}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <SectionTitle
              badge={formBadge}
              title={formTitle}
              subtitle={formSubtitle}
              alignment="center"
              headingLevel={2}
            />
          </div>
          <div className="mt-8 max-w-2xl mx-auto">{children}</div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby={featuresHeadingId}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge={featuresBadge}
            title={featuresTitle}
            subtitle={featuresSubtitle}
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {features.map((item) => (
              <div key={item.title} className="p-5 lg:p-6 card-light-gold">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3.5 icon-gold-wrapper">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold mb-1.5 text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#b8b8b8]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby={ctaHeadingId}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="relative max-w-4xl mx-auto rounded-2xl p-6 sm:p-8 lg:p-10 overflow-hidden border border-[#d4af37]/30"
            style={{
              background:
                "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2.5 text-white">
              {ctaTitle}
            </h2>
            <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
              {ctaDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink
                href="/contact"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Contact Us
              </ButtonLink>
              <ButtonLink href="/enquiry" variant="outline" size="md">
                Get a Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

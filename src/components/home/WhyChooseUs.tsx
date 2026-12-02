"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { TiltCard } from "@/components/ui/TiltCard";
import { Shield, Users, Globe, Heart, Zap, Award } from "lucide-react";

const reasons = [
  {
    title: "Multiple Services in One Place",
    description:
      "Access recruitment, IT solutions, tourism, travel booking, accommodation, vehicle services, and financial services under one trusted platform.",
    icon: Globe,
  },
  {
    title: "Customer-Focused Approach",
    description:
      "Every service is designed with your needs in mind. We prioritize clear communication, transparency, and personalized assistance.",
    icon: Heart,
  },
  {
    title: "Professional Assistance",
    description:
      "Our experienced team provides expert guidance across all service categories, ensuring you receive reliable and informed support.",
    icon: Users,
  },
  {
    title: "Convenient Solutions",
    description:
      "Simplify your experience by managing multiple personal and business requirements through a single point of contact.",
    icon: Zap,
  },
  {
    title: "Reliable Communication",
    description:
      "We maintain open channels of communication throughout your journey with us, keeping you informed at every step.",
    icon: Shield,
  },
  {
    title: "Commitment to Quality",
    description:
      "We continuously improve our services based on feedback and industry best practices to deliver consistent value.",
    icon: Award,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative section-padding"
      style={{ background: "var(--background)" }}
      aria-labelledby="why-choose-heading"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Why RJ GROUPS"
          title="Why Choose RJ GROUPS"
          subtitle="Six reasons why businesses and individuals trust us for their multi-service needs."
          headingLevel={2}
        />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          {reasons.map((reason) => (
            <TiltCard key={reason.title} className="mb-0">
              <article
                className="relative card-hover group p-5 lg:p-6 h-full card-light-gold"
              >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 icon-gold-wrapper">
                <reason.icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="text-lg font-bold mb-2 text-white">{reason.title}</h3>

              <p className="text-sm leading-relaxed text-[#b8b8b8]">{reason.description}</p>
            </article>
            </TiltCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

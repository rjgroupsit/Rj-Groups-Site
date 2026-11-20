"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Shield, Users, Globe, Heart, Zap, Award, Check } from "lucide-react";

const reasons = [
  {
    title: "Multiple Services in One Place",
    description: "Access recruitment, tourism, travel booking, accommodation, vehicle services, and financial services all under one trusted platform.",
    icon: Globe,
  },
  {
    title: "Customer-Focused Approach",
    description: "Every service is designed with your needs in mind. We prioritize clear communication, transparency, and personalized assistance.",
    icon: Heart,
  },
  {
    title: "Professional Assistance",
    description: "Our experienced team provides expert guidance across all service categories, ensuring you receive reliable and informed support.",
    icon: Users,
  },
  {
    title: "Convenient Solutions",
    description: "Simplify your experience by managing multiple service requirements through a single point of contact.",
    icon: Zap,
  },
  {
    title: "Reliable Communication",
    description: "We maintain open channels of communication throughout your journey with us, keeping you informed at every step.",
    icon: Shield,
  },
  {
    title: "Commitment to Quality",
    description: "We continuously improve our services based on feedback and industry best practices to deliver consistent value.",
    icon: Award,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="why-choose-heading">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "400px", height: "400px", top: "15%", left: "-100px", opacity: 0.1 }} />
        <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "15%", right: "-50px", opacity: 0.08 }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            badge="Why RJ GROUPS"
            title="Why Choose RJ GROUPS"
            subtitle="Six reasons why businesses and individuals trust us for their multi-service needs."
            headingLevel={2}
          />
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              className="relative card-hover group p-6 lg:p-8 h-full"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
            >
              <motion.div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))" }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.08, duration: 0.5, ease: "easeOut" }}
              />

              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <reason.icon className="h-7 w-7" aria-hidden="true" />
              </motion.div>

              <motion.h3 className="text-xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                {reason.title}
              </motion.h3>

              <motion.p className="leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                {reason.description}
              </motion.p>

              {/* Animated indicator */}
              <motion.div
                className="absolute bottom-6 right-6 w-10 h-10 rounded-xl opacity-0 group-hover:opacity-100"
                style={{ background: "rgba(255, 106, 0, 0.1)", border: "1px solid rgba(255, 106, 0, 0.2)" }}
                whileHover={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 0.3 }}
              >
                <Check className="h-5 w-5 mx-auto my-auto" style={{ color: "var(--primary-orange)" }} aria-hidden="true" />
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* Visual indicator bar */}
        <motion.div
          className="mt-16 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                className="flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  background: "rgba(255, 106, 0, 0.1)",
                  border: "1px solid rgba(255, 106, 0, 0.2)",
                  color: "var(--primary-orange)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.08, duration: 0.4 }}
              >
                <motion.span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                </motion.span>
                <span className="text-sm font-medium hidden sm:inline">{reason.title}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
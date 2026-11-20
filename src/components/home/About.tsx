"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Target, Eye, Zap, Heart, Shield, Users, Globe, Plane, Hotel, Car, Wallet, Briefcase, Check } from "lucide-react";

const missionVision = [
  {
    title: "Our Mission",
    description: "To provide accessible, dependable and customer-focused services across different industries while maintaining professionalism, transparency and quality.",
    icon: Target,
    accent: "var(--primary-orange)",
  },
  {
    title: "Our Vision",
    description: "To become a trusted multi-service organization known for delivering valuable solutions, creating opportunities and building strong customer relationships.",
    icon: Eye,
    accent: "var(--secondary-orange)",
  },
];

const coreValues = [
  { title: "Trust", description: "Building long-term relationships through honesty, reliability and transparency.", icon: Shield },
  { title: "Quality", description: "Delivering professional services with a focus on quality and customer satisfaction.", icon: Zap },
  { title: "Innovation", description: "Finding better ways to serve customers through continuous improvement.", icon: Heart },
  { title: "Commitment", description: "Working responsibly to meet customer expectations and business goals.", icon: Users },
];

const serviceAreas = [
  { name: "Recruitment Services", icon: Briefcase, href: "/recruitment" },
  { name: "Tourism Services", icon: Globe, href: "/tourism" },
  { name: "Travel Booking", icon: Plane, href: "/travel-booking" },
  { name: "Accommodation", icon: Hotel, href: "/accommodation" },
  { name: "Vehicle Services", icon: Car, href: "/vehicles" },
  { name: "Financial Services", icon: Wallet, href: "/financial-services" },
];

const whyChooseUs = [
  "Multiple services under one platform",
  "Customer-focused service approach",
  "Commitment to quality and reliability",
  "Convenient service access",
  "Professional communication and support",
  "Continuous improvement and innovation",
];

export default function About() {
  return (
    <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="about-heading">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "400px", height: "400px", top: "10%", right: "-100px", opacity: 0.15 }} />
        <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "20%", left: "-50px", opacity: 0.1 }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ABOUT INTRODUCTION */}
        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* LEFT CONTENT */}
          <div>
            <SectionTitle
              badge="About RJ GROUPS"
              title="Building Better Opportunities Through Trusted Services"
              subtitle="RJ GROUPS is focused on providing convenient and reliable solutions across multiple service categories. Our goal is to connect people with the services and opportunities they need through a customer-focused approach."
              alignment="left"
              headingLevel={2}
            />

            <motion.p
              className="mt-4 text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              From recruitment and tourism to travel booking, accommodation, vehicle services and financial services, we aim to make accessing different services easier and more convenient.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <ButtonLink href="/services" variant="gold" size="lg" rightIcon={<Zap className="h-5 w-5" aria-hidden="true" />}>
                Explore Our Services
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="lg">
                Contact Us
              </ButtonLink>
            </motion.div>
          </div>

          {/* RIGHT CONTENT - Visual Card */}
          <div className="relative">
            <motion.div
              className="relative p-8 lg:p-12 rounded-3xl glass-strong"
              style={{
                background: "linear-gradient(135deg, rgba(255, 106, 0, 0.1), rgba(23, 23, 23, 0.95))",
                border: "1px solid rgba(255, 106, 0, 0.2)",
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-extrabold mb-8 shadow-xl"
                style={{
                  background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))",
                  color: "#fff",
                  boxShadow: "0 20px 40px -15px rgba(255, 106, 0, 0.4)",
                }}
                whileHover={{ scale: 1.05, rotate: 3 }}
                transition={{ duration: 0.3 }}
              >
                RJ
              </motion.div>

              <motion.h3 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                RJ GROUPS
              </motion.h3>

              <motion.p className="leading-relaxed mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                Your Trusted Partner for Every Opportunity. We believe in providing accessible services, creating opportunities and building lasting customer relationships.
              </motion.p>

              <motion.div className="pt-6 border-t" style={{ borderColor: "var(--border)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <p className="text-sm uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>Our Commitment</p>
                <h4 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Trust. Quality. Commitment.</h4>
              </motion.div>
            </motion.div>

            {/* Decorative orbs */}
            <motion.div className="absolute -top-5 -right-5 w-24 h-24 rounded-full -z-10 blur-2xl" style={{ background: "var(--primary-orange)", opacity: 0.3 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6, duration: 0.5 }} aria-hidden="true" />
            <motion.div className="absolute -bottom-5 -left-5 w-24 h-24 rounded-full -z-10 blur-2xl" style={{ background: "var(--secondary-orange)", opacity: 0.3 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, duration: 0.5 }} aria-hidden="true" />
          </div>
        </motion.div>

        {/* MISSION AND VISION */}
        <motion.div
          className="mb-20 p-8 lg:p-12 rounded-3xl glass"
          style={{ background: "rgba(23, 23, 23, 0.6)", border: "1px solid var(--border)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            badge="Our Purpose"
            title="Mission & Vision"
            subtitle="Our purpose is to create meaningful opportunities and deliver reliable services."
            headingLevel={2}
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {missionVision.map((item, index) => (
              <motion.div
                key={item.title}
                className="relative p-8 rounded-2xl glass-strong h-full"
                style={{ border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: `linear-gradient(135deg, ${item.accent}, ${item.accent}CC)`, color: "#fff" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon className="h-7 w-7" aria-hidden="true" />
                </motion.div>

                <motion.h3 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                  {item.title}
                </motion.h3>

                <motion.p className="leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                  {item.description}
                </motion.p>

                <motion.div
                  className="absolute top-4 right-4 w-24 h-24 rounded-full blur-2xl opacity-20"
                  style={{ background: item.accent }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index }}
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CORE VALUES */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            badge="What Makes Us Different"
            title="Our Core Values"
            subtitle="The principles that guide our services and customer relationships."
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                className="relative p-7 rounded-2xl glass-strong h-full group"
                style={{ border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              >
                <motion.div
                  className="text-4xl mb-5"
                  style={{ color: "var(--primary-orange)" }}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <value.icon className="h-10 w-10" aria-hidden="true" />
                </motion.div>

                <motion.h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                  {value.title}
                </motion.h3>

                <motion.p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {value.description}
                </motion.p>

                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                  style={{ background: "linear-gradient(135deg, rgba(255, 106, 0, 0.1), transparent)" }}
                  transition={{ duration: 0.3 }}
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* SERVICE AREAS */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            badge="What We Do"
            title="Our Service Areas"
            subtitle="We aim to provide multiple services under one platform to make your experience easier and more convenient."
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {serviceAreas.map((service, index) => (
              <motion.div
                key={service.name}
                className="relative flex items-center gap-4 p-5 rounded-xl glass-strong group transition-all duration-300"
                style={{ border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                whileHover={{ y: -4, x: 4 }}
              >
                <motion.div
                  className="w-10 h-10 flex-shrink-0 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </motion.div>

                <Link
                  href={service.href}
                  className="font-semibold transition-colors group-hover:opacity-80"
                  style={{ color: "var(--text-primary)" }}
                >
                  {service.name}
                </Link>

                <motion.div
                  className="absolute right-4 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100"
                  style={{ background: "rgba(255, 106, 0, 0.2)", border: "1px solid rgba(255, 106, 0, 0.3)" }}
                  whileHover={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.3 }}
                >
                  <Check className="h-4 w-4" style={{ color: "var(--primary-orange)" }} aria-hidden="true" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* WHY CHOOSE US */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle
                badge="Why RJ GROUPS"
                title="Why Choose RJ GROUPS?"
                subtitle="We aim to make accessing multiple services simple and convenient. Our customer-focused approach emphasizes reliability, clear communication and continuous improvement."
                alignment="left"
                headingLevel={2}
              />
            </div>

            <div className="space-y-4">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={item}
                  className="flex items-center gap-4 p-4 rounded-xl glass-strong group"
                  style={{ border: "1px solid var(--border)" }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                  whileHover={{ x: 8 }}
                >
                  <motion.div
                    className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Check className="h-4.5 w-4.5" aria-hidden="true" />
                  </motion.div>

                  <motion.p className="font-medium" style={{ color: "var(--text-primary)" }}>
                    {item}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* FINAL CTA */}
        <motion.div
          className="relative rounded-3xl p-8 lg:p-16 text-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255, 106, 0, 0.15), rgba(255, 140, 50, 0.1))",
            border: "1px solid rgba(255, 106, 0, 0.2)",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <motion.div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "300px", height: "300px", top: "-100px", right: "-100px", opacity: 0.3 }} />
            <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "200px", height: "200px", bottom: "-50px", left: "-50px", opacity: 0.2 }} />
          </motion.div>

          <motion.h2 className="relative text-3xl sm:text-4xl lg:text-5xl font-bold mb-5" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Let Us Help You Find the Right Solution
          </motion.h2>

          <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Explore our services or contact our team to learn more about how RJ GROUPS can assist you.
          </motion.p>

          <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<Zap className="h-5 w-5" aria-hidden="true" />}>
              Get In Touch
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" size="lg">
              Explore Services
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
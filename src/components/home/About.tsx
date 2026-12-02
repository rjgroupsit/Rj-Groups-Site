"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  Target,
  Eye,
  Zap,
  Heart,
  Shield,
  Users,
  Globe,
  Plane,
  Hotel,
  Car,
  Wallet,
  Briefcase,
  Check,
  ArrowRight,
} from "lucide-react";

const missionVision = [
  {
    title: "Our Mission",
    description:
      "To provide accessible, dependable and customer-focused services across different industries while maintaining professionalism, transparency and quality.",
    icon: Target,
  },
  {
    title: "Our Vision",
    description:
      "To become a trusted multi-service organization known for delivering valuable solutions, creating opportunities and building strong customer relationships.",
    icon: Eye,
  },
];

const coreValues = [
  {
    title: "Trust",
    description: "Building long-term relationships through honesty, reliability and transparency.",
    icon: Shield,
  },
  {
    title: "Quality",
    description: "Delivering professional services with a focus on quality and customer satisfaction.",
    icon: Zap,
  },
  {
    title: "Innovation",
    description: "Finding better ways to serve customers through continuous improvement.",
    icon: Heart,
  },
  {
    title: "Commitment",
    description: "Working responsibly to meet customer expectations and business goals.",
    icon: Users,
  },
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
    <section
      className="relative section-padding"
      style={{ background: "var(--background)" }}
      aria-labelledby="about-heading"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ABOUT INTRODUCTION */}
        <motion.div
          className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          {/* LEFT CONTENT */}
          <div>
            <SectionTitle
              badge="About RJ GROUPS"
              title="Building Better Opportunities Through Trusted Services"
              subtitle="RJ GROUPS is focused on providing convenient and reliable solutions across multiple service categories through a customer-focused approach."
              alignment="left"
              headingLevel={2}
            />

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              From recruitment, software development, and tourism to travel booking, accommodation,
              vehicle services, and financial solutions, we make accessing essential services
              seamless and dependable.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <ButtonLink
                href="/services"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Our Services
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" size="md">
                Contact Us
              </ButtonLink>
            </div>
          </div>

          {/* RIGHT CONTENT - Executive Identity Card */}
          <div className="relative">
            <div className="relative p-6 sm:p-8 rounded-2xl card-gold-gradient">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-xl bg-[#0b0b0b] border border-[#d4af37]/40 p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/Logo.png"
                    alt="RJ GROUPS Logo"
                    width={44}
                    height={44}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">RJ GROUPS</h3>
                  <p className="text-xs font-medium tracking-wider text-[#d4af37] uppercase">
                    Consultancy &amp; Travel Agency Pvt. Ltd.
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#b8b8b8] mb-6">
                Your Trusted Partner for Every Opportunity. We believe in providing accessible
                services, creating career and business opportunities, and building lasting client
                relationships.
              </p>

              <div className="pt-4 border-t border-[#d4af37]/20 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#888888]">Our Commitment</p>
                  <p className="text-base font-bold text-[#f3d56f] mt-0.5">
                    Trust. Quality. Commitment.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#f3d56f]">
                  9+ Services
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* MISSION AND VISION */}
        <motion.div
          className="mb-14 p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#101010] border border-[#d4af37]/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            badge="Our Purpose"
            title="Mission & Vision"
            subtitle="Our purpose is to create meaningful opportunities and deliver reliable services."
            headingLevel={2}
          />

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {missionVision.map((item) => (
              <TiltCard key={item.title} className="mb-0">
                <div className="p-6 rounded-2xl card-light-gold h-full">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 icon-gold-wrapper">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
                  {item.description}
                </p>
              </div>
            </TiltCard>
            ))}
          </div>
        </motion.div>

        {/* CORE VALUES */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            badge="What Makes Us Different"
            title="Our Core Values"
            subtitle="The principles that guide our services and customer relationships."
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {coreValues.map((value) => (
              <TiltCard key={value.title} className="mb-0">
                <div className="p-5 lg:p-6 rounded-2xl card-light-gold h-full">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 icon-gold-wrapper">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">{value.title}</h3>
                <p className="text-sm leading-relaxed text-[#b8b8b8]">{value.description}</p>
              </div>
            </TiltCard>
            ))}
          </div>
        </motion.div>

        {/* SERVICE AREAS & WHY CHOOSE US */}
        <motion.div
          className="grid lg:grid-cols-2 gap-10 mb-14 items-start"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <SectionTitle
              badge="What We Do"
              title="Our Service Areas"
              subtitle="Multiple services under one roof to make your experience simpler and faster."
              alignment="left"
              headingLevel={2}
            />
            <div className="grid sm:grid-cols-2 gap-3.5 mt-6">
              {serviceAreas.map((service) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl card-light-gold group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 shrink-0 rounded-lg flex items-center justify-center icon-gold-wrapper">
                      <service.icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold text-white truncate">
                      {service.name}
                    </span>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#d4af37] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle
              badge="Why RJ GROUPS"
              title="Why Choose RJ GROUPS?"
              subtitle="Our customer-focused approach emphasizes reliability, clear communication, and continuous improvement."
              alignment="left"
              headingLevel={2}
            />
            <div className="space-y-3 mt-6">
              {whyChooseUs.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 px-4 py-3 rounded-xl card-light-gold"
                >
                  <div className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center bg-[#d4af37]/15 text-[#d4af37]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* FINAL CTA - Balanced Size & Padding */}
        <motion.div
          className="relative rounded-2xl p-6 sm:p-8 lg:p-10 text-center overflow-hidden border border-[#d4af37]/30"
          style={{
            background:
              "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl font-display font-bold mb-3 text-white">
            Let Us Help You Find the Right Solution
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
            Explore our services or contact our team to learn more about how RJ GROUPS can assist you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <ButtonLink
              href="/contact"
              variant="gold"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Get In Touch
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" size="md">
              Explore Services
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

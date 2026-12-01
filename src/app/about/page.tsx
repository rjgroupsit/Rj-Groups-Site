"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import {
  ArrowRight,
  Users,
  Globe,
  Plane,
  Hotel,
  Car,
  Wallet,
  Target,
  Eye,
  Shield,
  Heart,
  Sparkles,
  Award,
  Briefcase,
  Check,
  DollarSign,
  Send,
  Code2,
  MapPin,
} from "lucide-react";

const services = [
  {
    title: "Recruitment & Careers",
    description:
      "Professional recruitment, IT & BPO hiring, and employment support connecting talent with opportunities.",
    icon: Users,
    href: "/recruitment",
  },
  {
    title: "Tourism",
    description:
      "Explore domestic and international destinations with curated travel packages and guided planning.",
    icon: Globe,
    href: "/tourism",
  },
  {
    title: "Travel Booking",
    description:
      "Convenient flight, train, bus, and itinerary planning with reliable end-to-end support.",
    icon: Plane,
    href: "/travel-booking",
  },
  {
    title: "Accommodation",
    description:
      "Comfortable hotel, resort, and homestay reservations tailored to your travel budget.",
    icon: Hotel,
    href: "/accommodation",
  },
  {
    title: "Vehicle Services",
    description:
      "Dependable vehicle rentals and group transportation solutions for every journey.",
    icon: Car,
    href: "/vehicles",
  },
  {
    title: "Financial Services",
    description:
      "Financial service guidance, business support, and personalized consultation enquiries.",
    icon: Wallet,
    href: "/financial-services",
  },
  {
    title: "Foreign Currency Exchange",
    description:
      "Competitive foreign currency exchange rates for international travel and corporate needs.",
    icon: DollarSign,
    href: "/foreign-currency-exchange",
  },
  {
    title: "Send Money Abroad",
    description:
      "Fast, secure, and transparent international remittance and money transfer assistance.",
    icon: Send,
    href: "/send-money-abroad",
  },
  {
    title: "Software Development",
    description:
      "Custom web applications, mobile apps, and scalable software tailored for modern businesses.",
    icon: Code2,
    href: "/software-development",
  },
];

const values = [
  {
    icon: Shield,
    title: "Trust & Transparency",
    description:
      "We value clear communication, responsible service, and transparent interactions.",
  },
  {
    icon: Heart,
    title: "Customer Commitment",
    description:
      "We focus on understanding customer requirements and providing attentive support.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description:
      "We embrace practical ideas, modern technology, and smart workflows across all verticals.",
  },
  {
    icon: Award,
    title: "Quality & Care",
    description:
      "We deliver every engagement with precision, professionalism, and dedicated care.",
  },
];

const missionVision = [
  {
    title: "Our Mission",
    description:
      "To bring multiple service categories together and provide customers with accessible, organized, and dependable assistance through a unified corporate brand.",
    icon: Target,
  },
  {
    title: "Our Vision",
    description:
      "To grow RJ GROUPS as a premier multi-service organization known for customer focus, professional integrity, and continuous innovation.",
    icon: Eye,
  },
];

const whyChoose = [
  { icon: Globe, title: "9+ Integrated Services", desc: "One unified platform for diverse needs" },
  { icon: Heart, title: "Dedicated Support", desc: "Responsive assistance at every step" },
  { icon: Shield, title: "Clear Communication", desc: "Transparent processes and updates" },
  { icon: Briefcase, title: "Business & Personal", desc: "Solutions tailored for individuals & firms" },
];

const heroHighlights = [
  { value: "9+", label: "Core Verticals" },
  { value: "100%", label: "Client Focused" },
  { value: "6 Days", label: "Office Support" },
  { value: "24/7", label: "WhatsApp Help" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION - Properly Aligned */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-12 lg:pb-16"
        style={{ background: "var(--background)" }}
        aria-labelledby="about-hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow orb-gold" style={{ opacity: 0.14 }} />
          <div className="orb-glow orb-gold-2" style={{ opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT CONTENT */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-5 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Discover RJ GROUPS
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-[1.14] tracking-tight text-white"
              >
                More Than One Service.
                <span className="block gradient-gold-text mt-1">
                  One Trusted Partner.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
                RJ GROUPS Consultancy and Travel Agency Private Limited brings recruitment,
                software development, tourism, travel booking, accommodation, vehicle solutions,
                and financial services together under one reliable corporate identity.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href="/services"
                  variant="gold"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Explore Services
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="md">
                  Contact Us
                </ButtonLink>
              </div>
            </motion.div>

            {/* RIGHT VISUAL COMPOSITION - Sleek Executive Profile Card */}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="relative rounded-2xl p-6 sm:p-7 card-gold-gradient">
                <div className="flex items-center gap-4 pb-5 border-b border-[#d4af37]/20">
                  <div className="w-16 h-16 rounded-2xl bg-[#0b0b0b] border border-[#d4af37]/40 p-2.5 flex items-center justify-center shrink-0">
                    <Image
                      src="/images/Logo.png"
                      alt="RJ GROUPS Consultancy and Travel Agency Private Limited"
                      width={52}
                      height={52}
                      priority
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">RJ GROUPS</h2>
                    <p className="text-[11px] font-semibold tracking-wider text-[#d4af37] uppercase mt-0.5">
                      Consultancy &amp; Travel Agency Pvt. Ltd.
                    </p>
                    <p className="text-xs text-[#888888] flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3 text-[#d4af37]" aria-hidden="true" />
                      Kuzhithurai, Tamil Nadu
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 my-5">
                  {heroHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="p-3.5 rounded-xl bg-[#0c0c0c]/90 border border-[#d4af37]/20 text-center"
                    >
                      <p className="text-xl sm:text-2xl font-display font-bold gradient-gold-text">
                        {item.value}
                      </p>
                      <p className="text-xs text-[#b8b8b8] mt-0.5">{item.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#d4af37]/20">
                  <span className="text-xs sm:text-sm font-medium text-[#f3d56f]">
                    One Partner. Multiple Possibilities.
                  </span>
                  <Sparkles className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="about-intro-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-2xl p-6 sm:p-8 card-gold-gradient">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center icon-gold-wrapper mb-5">
                  <Briefcase className="h-6 w-6" aria-hidden="true" />
                </div>

                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight">
                  One Roof.
                  <span className="block gradient-gold-text">Multiple Opportunities.</span>
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
                  Bringing diverse consultancy, technology, travel, and financial service categories
                  together so individuals and enterprises can access dependable solutions in one place.
                </p>

                <div className="mt-6 gold-line-short" aria-hidden="true" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <SectionTitle
                badge="Who We Are"
                title="Bringing Services Together"
                subtitle="RJ GROUPS is a multi-service corporate group providing structured access to recruitment, software development, tourism, travel booking, accommodation, vehicles, and financial services."
                alignment="left"
                headingLevel={2}
              />

              <div className="mt-5 space-y-3">
                {[
                  "Multiple service categories under one trusted brand",
                  "Customer-focused communication and dedicated support",
                  "Tailored solutions across business and personal needs",
                  "Professional, transparent, and accountable service approach",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center bg-[#d4af37]/15 text-[#d4af37]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-white/90">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <ButtonLink
                  href="/contact"
                  variant="gold"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Connect With Us
                </ButtonLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby="mission-vision-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Our Direction"
            title="Mission & Vision"
            subtitle="The principles that guide our approach to serving customers across multiple industries."
            headingLevel={2}
          />

          <div className="grid gap-6 md:grid-cols-2 mt-8">
            {missionVision.map((item) => (
              <div key={item.title} className="rounded-2xl p-6 sm:p-7 card-light-gold h-full">
                <div className="mb-4 inline-flex w-12 h-12 rounded-xl items-center justify-center icon-gold-wrapper">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5">{item.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR BUSINESS SERVICES - Clean, Crisp & Aligned */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="services-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="What We Offer"
            title="Our Business Services"
            subtitle="Explore the complete range of professional services available through RJ GROUPS."
            headingLevel={2}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="relative group rounded-2xl p-5 lg:p-6 card-light-gold flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center icon-gold-wrapper">
                    <service.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold tracking-wider text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/25 px-2.5 py-1 rounded-full">
                    RJ / 0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>

                <p className="text-sm leading-relaxed text-[#b8b8b8] flex-1 mb-5">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="service-cta mt-auto"
                >
                  <span>Explore Service</span>
                  <span className="service-cta-arrow">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <ButtonLink
              href="/services"
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              View All Services
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* OUR CORE VALUES */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby="values-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="What Matters to Us"
            title="Our Core Values"
            subtitle="The values that shape how we approach our work and customer relationships."
            headingLevel={2}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-8">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl p-5 lg:p-6 card-light-gold h-full">
                <div className="mb-4 inline-flex w-11 h-11 rounded-xl items-center justify-center icon-gold-wrapper">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-sm leading-relaxed text-[#b8b8b8]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="why-choose-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <SectionTitle
              badge="Why RJ GROUPS"
              title="A Connected Approach To Multiple Needs"
              subtitle="Different requirements call for specialized assistance. RJ GROUPS brings nine core service categories together under one brand, making discovery and execution effortless."
              alignment="left"
              headingLevel={2}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChoose.map((item) => (
                <div key={item.title} className="rounded-2xl p-5 card-light-gold">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center icon-gold-wrapper mb-3">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-[#b8b8b8] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby="final-cta-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10 text-center border border-[#d4af37]/30"
            style={{
              background:
                "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2.5">
              Let&apos;s Build Something <span className="gradient-gold-text">Together</span>
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#b8b8b8] mb-6">
              Have a requirement or want to learn more about our services? Connect with RJ GROUPS and
              let&apos;s discuss how we can assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink
                href="/contact"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Connect With Us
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

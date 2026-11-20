"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, Users, Globe, Plane, Hotel, Car, Wallet, Target, Eye, Shield, Heart, Sparkles, Award, Briefcase, Check } from "lucide-react";

const services = [
  { title: "Recruitment", description: "Professional recruitment and employment support connecting candidates with opportunities.", icon: Users, href: "/recruitment" },
  { title: "Tourism", description: "Explore destinations and discover memorable travel experiences.", icon: Globe, href: "/tourism" },
  { title: "Travel Booking", description: "Convenient travel planning and booking assistance.", icon: Plane, href: "/travel-booking" },
  { title: "Accommodation", description: "Accommodation assistance for comfortable and convenient stays.", icon: Hotel, href: "/accommodation" },
  { title: "Vehicle Services", description: "Vehicle solutions and transportation assistance for different travel needs.", icon: Car, href: "/vehicles" },
  { title: "Financial Services", description: "Financial service information and consultation enquiries.", icon: Wallet, href: "/financial-services" },
];

const values = [
  { icon: Shield, title: "Trust & Transparency", description: "We value clear communication, responsible service and transparent interactions." },
  { icon: Heart, title: "Customer Commitment", description: "We focus on understanding customer requirements and providing appropriate support." },
  { icon: Sparkles, title: "Innovation", description: "We embrace practical ideas and modern approaches across our service areas." },
  { icon: Award, title: "Quality & Care", description: "We aim to deliver every service with attention, professionalism and care." },
];

const missionVision = [
  {
    title: "Our Mission",
    description: "To bring multiple service categories together and provide customers with accessible, organized and dependable service assistance through a unified corporate brand.",
    icon: Target,
  },
  {
    title: "Our Vision",
    description: "To develop RJ GROUPS as a recognizable multi-service brand known for customer focus, professional interactions and continuous improvement across its service areas.",
    icon: Eye,
  },
];

const whyChoose = [
  { icon: Globe, title: "Multiple Services" },
  { icon: Heart, title: "Customer Support" },
  { icon: Shield, title: "Clear Communication" },
  { icon: Briefcase, title: "Business Solutions" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-20 lg:pb-28" style={{ background: "var(--background)" }} aria-labelledby="about-hero-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-100px", right: "-100px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-50px", left: "-50px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{
                  background: "rgba(255, 106, 0, 0.15)",
                  border: "1px solid rgba(255, 106, 0, 0.3)",
                  color: "var(--primary-orange)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <motion.span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                </motion.span>
                <span className="text-sm font-semibold">Discover RJ GROUPS</span>
              </motion.div>

              <motion.h1
                id="about-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight"
                style={{ color: "var(--text-primary)" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                More Than
                <br />
                <span className="gradient-text-orange block">One Service.</span>
                <span className="block">One Trusted Partner.</span>
              </motion.h1>

              <motion.p
                className="mt-7 max-w-xl text-base leading-relaxed sm:text-lg"
                style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                RJ GROUPS brings multiple service areas together under one corporate identity, including recruitment, tourism, travel booking, accommodation, vehicle services and financial services.
              </motion.p>

              <motion.div
                className="mt-9 flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <ButtonLink href="/services" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                  Explore Services
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="lg">
                  Contact Us
                </ButtonLink>
              </motion.div>
            </motion.div>

            {/* VISUAL COMPOSITION */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9 }}
              className="relative mx-auto w-full max-w-xl"
            >
              <motion.div
                className="relative rounded-3xl border p-6 lg:p-9"
                style={{
                  background: "linear-gradient(135deg, #FFF5D6, #F5D77A)",
                  borderColor: "#E5C15B",
                  boxShadow: "0 25px 50px -15px rgba(212, 175, 55, 0.3), 0 0 0 1px rgba(212, 175, 55, 0.2)",
                  color: "#171717",
                }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#D4AF37" }}>
                      RJ GROUPS
                    </p>
                    <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: "#171717" }}>
                      Multiple Services
                    </h2>
                  </div>
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #FFD76A)", color: "#080808" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Briefcase className="h-7 w-7" aria-hidden="true" />
                  </motion.div>
                </div>

                <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4">
                  {services.map((service) => (
                    <motion.div
                      key={service.title}
                      whileHover={{ y: -7, rotate: -1 }}
                      transition={{ duration: 0.2 }}
                      className="relative rounded-2xl p-4"
                      style={{ background: "#FFFFFF", border: "1px solid #E5C15B", boxShadow: "0 10px 30px -10px rgba(212, 175, 55, 0.2)" }}
                    >
                      <motion.div
                        className="mb-4 inline-flex rounded-xl p-3"
                        style={{ background: "rgba(212, 175, 55, 0.15)", color: "#D4AF37" }}
                      >
                        <service.icon className="h-5 w-5" aria-hidden="true" />
                      </motion.div>
                      <p className="text-sm font-bold" style={{ color: "#171717" }}>
                        {service.title}
                      </p>
                      <motion.div
                        className="mt-3 h-1 w-10 rounded-full"
                        style={{ background: "linear-gradient(135deg, #D4AF37, #FFD76A)" }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t pt-5" style={{ borderColor: "#E5C15B" }}>
                  <span className="text-sm" style={{ color: "#737373" }}>
                    One Partner. Multiple Possibilities.
                  </span>
                  <Sparkles className="text-[#D4AF37]" size={22} aria-hidden="true" />
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-3 -top-5 rounded-2xl p-4"
                style={{ background: "rgba(255, 245, 214, 0.9)", border: "1px solid #E5C15B", backdropFilter: "blur(10px)" }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                aria-hidden="true"
              >
                <Globe className="text-[#D4AF37]" size={28} />
              </motion.div>

              <motion.div
                className="absolute -bottom-5 -left-3 rounded-2xl p-4"
                style={{ background: "rgba(255, 245, 214, 0.9)", border: "1px solid #E5C15B", backdropFilter: "blur(10px)" }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                aria-hidden="true"
              >
                <Briefcase className="text-[#F5D77A]" size={28} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="about-intro-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "400px", height: "400px", top: "10%", left: "-100px", opacity: 0.08 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <motion.div
                className="relative overflow-hidden rounded-3xl p-8 lg:p-12 glass-strong"
                style={{ border: "1px solid rgba(255, 106, 0, 0.2)" }}
              >
                <motion.div className="relative">
                  <Briefcase className="text-[var(--primary-orange)]" size={65} aria-hidden="true" />

                  <motion.h2 className="relative mt-8 text-3xl font-extrabold sm:text-4xl" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    One Roof.
                    <span className="block gradient-text-orange">Multiple Opportunities.</span>
                  </motion.h2>

                  <motion.p className="relative mt-5 max-w-md leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    Bringing different service categories together to make discovering and accessing business solutions simpler.
                  </motion.p>

                  <motion.div className="relative mt-9 h-1.5 w-32 rounded-full" style={{ background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))" }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }} />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitle
                badge="Who We Are"
                title="Bringing Services Together."
                subtitle="RJ GROUPS is a multi-service corporate group focused on providing access to different service categories through one brand. Our service areas include recruitment, tourism, travel booking, accommodation, vehicle services and financial service assistance."
                alignment="left"
                headingLevel={2}
              />

              <motion.p className="mt-5 leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                We aim to make the customer experience straightforward through clear communication, organized service information and customer-focused assistance.
              </motion.p>

              <motion.div className="mt-8 space-y-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                {[
                  "Multiple service categories under one brand",
                  "Customer-focused communication",
                  "Solutions across different business needs",
                  "Professional and responsible service approach",
                ].map((item) => (
                  <motion.div key={item} className="flex items-start gap-3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                    <motion.div className="w-5 h-5 flex-shrink-0 rounded-full flex items-center justify-center" style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}>
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </motion.div>
                    <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div className="mt-9" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                  Connect With Us
                </ButtonLink>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="mission-vision-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Our Direction"
              title="Mission & Vision"
              subtitle="The principles that guide our approach to serving customers across multiple industries."
              headingLevel={2}
            />
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 mt-12">
            {missionVision.map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -7 }}
                className="relative rounded-3xl p-8 lg:p-10 glass-strong h-full"
                style={{ border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className="mb-6 inline-flex rounded-2xl p-4"
                  style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                >
                  <item.icon className="h-8 w-8" aria-hidden="true" />
                </motion.div>
                <motion.h3 className="text-2xl font-extrabold" style={{ color: "var(--text-primary)" }}>{item.title}</motion.h3>
                <motion.p className="mt-5 leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{item.description}</motion.p>
                <motion.div className="mt-8 h-1 w-20 rounded-full" style={{ background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))" }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="services-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "400px", height: "400px", bottom: "10%", left: "-100px", opacity: 0.08 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="What We Offer"
              title="Our Business Services"
              subtitle="Explore the different service categories available through RJ GROUPS."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                whileHover={{ y: -8 }}
                className="relative group rounded-2xl p-7 glass-strong"
                style={{ border: "1px solid var(--border)" }}
              >
                <div className="flex items-start justify-between">
                  <motion.div
                    className="rounded-2xl p-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                  >
                    <service.icon className="h-7 w-7" aria-hidden="true" />
                  </motion.div>
                  <span className="text-sm font-bold" style={{ color: "var(--primary-orange)" }}>
                    RJ / 0{services.indexOf(service) + 1}
                  </span>
                </div>

                <motion.h3 className="mt-7 text-xl font-extrabold" style={{ color: "var(--text-primary)" }}>{service.title}</motion.h3>
                <motion.p className="mt-3 min-h-[72px] leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{service.description}</motion.p>

                <Link
                  href={service.href}
                  className="mt-7 inline-flex items-center gap-2 font-bold transition-colors group"
                  style={{ color: "var(--text-primary)" }}
                >
                  Explore Service
                  <motion.span
                    className="transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--primary-orange)" }}
                  >
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="mt-12 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <ButtonLink href="/services" variant="outline" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
              View All Services
            </ButtonLink>
          </motion.div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="values-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="What Matters to Us"
              title="Our Core Values"
              subtitle="The values that shape how we approach our work and customer relationships."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                whileHover={{ y: -7 }}
                className="relative rounded-2xl p-7 glass-strong"
                style={{ border: "1px solid var(--border)" }}
              >
                <motion.div
                  className="mb-6 inline-flex rounded-2xl p-4"
                  style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                >
                  <value.icon className="h-7 w-7" aria-hidden="true" />
                </motion.div>
                <motion.h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{value.title}</motion.h3>
                <motion.p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{value.description}</motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="why-choose-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitle
                badge="Why RJ GROUPS"
                title="A Connected Approach To Multiple Needs."
                subtitle="Different requirements can call for different types of assistance. RJ GROUPS brings its service categories together under one brand, helping customers explore the available options in one place."
                alignment="left"
                headingLevel={2}
              />
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {whyChoose.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ scale: 1.04 }}
                  className="relative rounded-2xl p-5 lg:p-7 glass-strong"
                  style={{ border: "1px solid var(--border)" }}
                >
                  <motion.div
                    className="text-[var(--primary-orange)]"
                    style={{ color: "var(--primary-orange)" }}
                  >
                    <item.icon className="h-8 w-8" aria-hidden="true" />
                  </motion.div>
                  <motion.h3 className="mt-5 text-sm font-bold sm:text-base" style={{ color: "var(--text-primary)" }}>{item.title}</motion.h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="final-cta-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-100px", left: "-100px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="relative overflow-hidden rounded-3xl p-8 lg:p-16 text-center"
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

            <motion.div className="relative mx-auto max-w-3xl">
              <motion.div className="mx-auto mb-6" style={{ color: "var(--primary-orange)" }} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 0.5 }}>
                <Sparkles className="h-10 w-10" aria-hidden="true" />
              </motion.div>

              <motion.h2 className="relative text-3xl font-extrabold sm:text-5xl" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                Let&apos;s Build Something
                <span className="block gradient-text-orange">Together.</span>
              </motion.h2>

              <motion.p className="mx-auto mt-6 max-w-xl leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                Have a requirement or want to know more about our services? Connect with RJ GROUPS and let&apos;s discuss how we can assist.
              </motion.p>

<motion.div className="mt-9" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                  Connect With Us
                </ButtonLink>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
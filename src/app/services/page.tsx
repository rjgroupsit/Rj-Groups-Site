"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Briefcase, Users, Globe, Plane, Hotel, Car, Wallet, ArrowRight, Check, Sparkles } from "lucide-react";

const allServices = [
  {
    id: 1,
    title: "Recruitment",
    description: "Professional recruitment and employment support connecting candidates with opportunities.",
    icon: Users,
    href: "/recruitment",
    features: ["Job Opportunities", "Candidate Support", "Career Assistance"],
    featured: true,
  },
  {
    id: 2,
    title: "Tourism",
    description: "Explore destinations and discover memorable travel experiences.",
    icon: Globe,
    href: "/tourism",
    features: ["Destination Planning", "Tour Packages", "Travel Assistance"],
    featured: false,
  },
  {
    id: 3,
    title: "Travel Booking",
    description: "Convenient travel planning and booking assistance.",
    icon: Plane,
    href: "/travel-booking",
    features: ["Travel Reservations", "Journey Planning", "Booking Assistance"],
    featured: false,
  },
  {
    id: 4,
    title: "Accommodation",
    description: "Accommodation assistance for comfortable and convenient stays.",
    icon: Hotel,
    href: "/accommodation",
    features: ["Room Reservations", "Stay Options", "Booking Assistance"],
    featured: false,
  },
  {
    id: 5,
    title: "Vehicle Services",
    description: "Vehicle solutions and transportation assistance for different travel needs.",
    icon: Car,
    href: "/vehicles",
    features: ["Vehicle Booking", "Travel Options", "Transportation Support"],
    featured: false,
  },
  {
    id: 6,
    title: "Financial Services",
    description: "Financial service information and consultation enquiries.",
    icon: Wallet,
    href: "/financial-services",
    features: ["Financial Enquiries", "Application Assistance", "Customer Support"],
    featured: false,
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="services-hero-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-100px", right: "-100px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-50px", left: "-50px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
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
              <span className="text-sm font-semibold">All Services</span>
            </motion.div>

            <motion.h1
              id="services-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Our Professional
              <br />
              <span className="gradient-text-orange block">Services</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              RJ GROUPS brings multiple service categories together to make accessing different solutions easier and more convenient. Explore our complete range of professional services.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="services-grid-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.1 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "-100px", left: "-100px", opacity: 0.08 }} />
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
              title="Explore All Services"
              subtitle="Each service is designed to provide professional assistance and reliable solutions for your specific needs."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {allServices.map((service, index) => (
              <motion.article
                key={service.id}
                className="relative card-hover group h-full"
                style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              >
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))" }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.5, ease: "easeOut" }}
                />

                {service.featured && (
                  <motion.span
                    className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: "rgba(255, 106, 0, 0.2)",
                      color: "var(--primary-orange)",
                      border: "1px solid rgba(255, 106, 0, 0.3)",
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                  >
                    Popular
                  </motion.span>
                )}

                <div className="p-6 lg:p-8 h-full flex flex-col">
                  <motion.div
                    className="service-icon-wrapper mb-6"
                    whileHover={{ scale: 1.05, rotate: 3 }}
                    transition={{ duration: 0.3 }}
                  >
                    <service.icon className="h-8 w-8" aria-hidden="true" />
                  </motion.div>

                  <motion.h3
                    className="text-xl font-bold mb-4"
                    style={{ color: "var(--text-primary)" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.08 }}
                  >
                    {service.title}
                  </motion.h3>

                  <motion.p
                    className="mb-6 flex-1 leading-relaxed"
                    style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08 }}
                  >
                    {service.description}
                  </motion.p>

                  <motion.div
                    className="space-y-3 mb-8"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.08 }}
                  >
                    {service.features.map((feature, fIndex) => (
                      <motion.div
                        key={feature}
                        className="flex items-center gap-3 text-sm"
                        style={{ color: "var(--text-secondary)" }}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.08 + fIndex * 0.05 }}
                      >
                        <motion.div
                          className="w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full"
                          style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                        >
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </motion.div>
                        {feature}
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.08 }}
                  >
                    <Link
                      href={service.href}
                      className="w-full inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300 group"
                      style={{
                        background: "rgba(255, 106, 0, 0.1)",
                        border: "1px solid rgba(255, 106, 0, 0.2)",
                        color: "var(--primary-orange)",
                      }}
                      aria-label={`View details about ${service.title}`}
                    >
                      View Details
                      <motion.div
                        className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full"
                        style={{ background: "rgba(255, 106, 0, 0.2)", border: "1px solid rgba(255, 106, 0, 0.3)" }}
                        whileHover={{ scale: 1.1, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="h-4 w-4" style={{ color: "var(--primary-orange)" }} aria-hidden="true" />
                      </motion.div>
                    </Link>
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            className="relative mt-16 rounded-3xl p-8 lg:p-16 text-center overflow-hidden"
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

            <motion.h3 className="relative text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Looking for the Right Service?
            </motion.h3>

            <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Our team is ready to help you with your enquiries. Contact RJ GROUPS to learn more about our services.
            </motion.p>

            <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                Contact Us
              </ButtonLink>
              <ButtonLink href="/enquiry" variant="outline" size="lg">
                Get a Quote
              </ButtonLink>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
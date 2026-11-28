"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Briefcase, Globe, Plane, Hotel, Car, Wallet, Users, MapPin, Ticket, Bus, Landmark, Check, ChevronRight, DollarSign, Send, Code2 } from "lucide-react";

const services = [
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
  {
    id: 7,
    title: "Foreign Currency Exchange",
    description: "Competitive foreign currency exchange for travel and business needs.",
    icon: DollarSign,
    href: "/foreign-currency-exchange",
    features: ["Best Exchange Rates", "Multi-Currency Support", "Secure Transactions"],
    featured: false,
  },
  {
    id: 8,
    title: "Send Money Abroad",
    description: "Secure and fast international money transfer services.",
    icon: Send,
    href: "/send-money-abroad",
    features: ["International Remittance", "Fast Delivery", "Competitive Fees"],
    featured: false,
  },
  {
    id: 9,
    title: "Software Development",
    description: "Custom software development solutions for businesses of all sizes.",
    icon: Code2,
    href: "/software-development",
    features: ["Web Applications", "Mobile Apps", "Enterprise Software"],
    featured: false,
  },
];

export default function Services() {
  return (
    <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="services-heading">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.1 }} />
        <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "-100px", left: "-100px", opacity: 0.08 }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            badge="What We Offer"
            title="Our Professional Services"
            subtitle="RJ GROUPS brings multiple service categories together to make accessing different solutions easier and more convenient."
            headingLevel={2}
          />
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className="relative service-card group h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
            >
              {/* Top accent bar */}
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
                {/* ICON */}
                <motion.div
                  className="service-icon-wrapper mb-6"
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon className="h-8 w-8" aria-hidden="true" />
                </motion.div>

                {/* TITLE */}
                <motion.h3
                  className="text-xl font-bold mb-4"
                  style={{ color: "var(--text-primary)" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.08 }}
                >
                  {service.title}
                </motion.h3>

                {/* DESCRIPTION */}
                <motion.p
                  className="mb-6 flex-1 leading-relaxed"
                  style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.08 }}
                >
                  {service.description}
                </motion.p>

                {/* FEATURES */}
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

                {/* BUTTON */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                >
                  <Link
                    href={service.href}
                    className="service-cta group"
                    aria-label={`View details about ${service.title}`}
                  >
                    View Details
                    <motion.div
                      className="service-cta-arrow"
                      whileHover={{ scale: 1.1, rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* BOTTOM CTA */}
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
            <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ChevronRight className="h-5 w-5" aria-hidden="true" />}>
              Contact Us
            </ButtonLink>
            <ButtonLink href="/enquiry" variant="outline" size="lg">
              Get a Quote
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import {
  Users,
  Globe,
  Plane,
  Hotel,
  Car,
  Wallet,
  DollarSign,
  Send,
  Code2,
  ArrowRight,
  Check,
} from "lucide-react";

const allServices = [
  {
    id: 1,
    title: "Recruitment & Careers",
    description:
      "Professional recruitment, IT & BPO hiring, and career placement support connecting candidates with opportunities.",
    icon: Users,
    href: "/recruitment",
    features: ["Full-Stack & Trainer Roles", "BPO Lead Generation", "Career Assistance"],
    featured: true,
  },
  {
    id: 2,
    title: "Tourism",
    description: "Explore domestic and international destinations with curated travel packages.",
    icon: Globe,
    href: "/tourism",
    features: ["Destination Planning", "Tour Packages", "Travel Assistance"],
    featured: false,
  },
  {
    id: 3,
    title: "Travel Booking",
    description: "Convenient flight, train, bus, and itinerary planning with reliable assistance.",
    icon: Plane,
    href: "/travel-booking",
    features: ["Flight & Rail Booking", "Journey Planning", "Booking Support"],
    featured: false,
  },
  {
    id: 4,
    title: "Accommodation",
    description: "Comfortable hotel, resort, and homestay reservations tailored to your stay.",
    icon: Hotel,
    href: "/accommodation",
    features: ["Room Reservations", "Stay Options", "Flexible Scheduling"],
    featured: false,
  },
  {
    id: 5,
    title: "Vehicle Services",
    description: "Cars, SUVs, vans, and coaches for local, airport, and outstation travel.",
    icon: Car,
    href: "/vehicles",
    features: ["Vehicle Booking", "Group Coaches", "Transportation Support"],
    featured: false,
  },
  {
    id: 6,
    title: "Financial Services",
    description: "Financial service information, planning, and business consultation enquiries.",
    icon: Wallet,
    href: "/financial-services",
    features: ["Financial Enquiries", "Application Assistance", "Advisory Support"],
    featured: false,
  },
  {
    id: 7,
    title: "Foreign Currency Exchange",
    description: "Competitive foreign currency exchange rates for travel and corporate needs.",
    icon: DollarSign,
    href: "/foreign-currency-exchange",
    features: ["Best Exchange Rates", "Multi-Currency Support", "Secure Transactions"],
    featured: false,
  },
  {
    id: 8,
    title: "Send Money Abroad",
    description: "Fast, compliant, and secure international money transfer services.",
    icon: Send,
    href: "/send-money-abroad",
    features: ["International Remittance", "Fast Delivery", "Transparent Fees"],
    featured: false,
  },
  {
    id: 9,
    title: "Software Development",
    description: "Custom web applications, mobile apps, and scalable enterprise software.",
    icon: Code2,
    href: "/software-development",
    features: ["React & Python Apps", "Mobile Apps", "Enterprise Systems"],
    featured: false,
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-10 lg:pb-12"
        style={{ background: "var(--background)" }}
        aria-labelledby="services-hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow orb-gold" style={{ opacity: 0.14 }} />
          <div className="orb-glow orb-gold-2" style={{ opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-4 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">All Services</span>
            </div>

            <h1
              id="services-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-white"
            >
              Our Professional <span className="gradient-gold-text">Services</span>
            </h1>

            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              RJ GROUPS brings nine specialized service verticals together to make accessing personal
              and business solutions simpler and more dependable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="services-grid-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="What We Offer"
            title="Explore All Services"
            subtitle="Each service is designed to provide professional assistance and reliable solutions for your specific needs."
            headingLevel={2}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {allServices.map((service) => (
              <article key={service.id} className="relative service-card group flex flex-col p-5 lg:p-6">
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ background: "linear-gradient(90deg, var(--gold), var(--gold-light))" }}
                  aria-hidden="true"
                />

                {service.featured && (
                  <span className="absolute top-5 right-5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#d4af37]/15 text-[#f3d56f] border border-[#d4af37]/30">
                    Hiring Now
                  </span>
                )}

                <div className="service-icon-wrapper mb-4">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="text-lg font-bold mb-2 text-white">{service.title}</h3>

                <p className="text-sm leading-relaxed text-[#b8b8b8] mb-4 flex-1">
                  {service.description}
                </p>

                <div className="space-y-2 mb-5">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#c8c8c8]">
                      <span className="w-4 h-4 shrink-0 flex items-center justify-center rounded-full bg-[#d4af37]/15 text-[#d4af37]">
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={service.href}
                  className="service-cta mt-auto"
                  aria-label={`View details about ${service.title}`}
                >
                  <span>View Details</span>
                  <span className="service-cta-arrow">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div
            className="relative mt-12 rounded-2xl p-6 sm:p-8 lg:p-10 text-center overflow-hidden border border-[#d4af37]/30"
            style={{
              background:
                "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
            }}
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold mb-2.5 text-white">
              Looking for the Right Service?
            </h3>
            <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
              Our team is ready to help you with your enquiries. Contact RJ GROUPS to learn more about our services.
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

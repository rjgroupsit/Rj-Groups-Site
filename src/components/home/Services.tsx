"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  Globe,
  Plane,
  Hotel,
  Car,
  Wallet,
  Users,
  Check,
  ChevronRight,
  DollarSign,
  Send,
  Code2,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Recruitment & Careers",
    description: "Professional recruitment, IT & BPO hiring, and career placement support.",
    icon: Users,
    href: "/recruitment",
    features: ["Tech & Trainer Roles", "BPO Lead Generation", "Career Guidance"],
    featured: true,
  },
  {
    id: 2,
    title: "Tourism",
    description: "Explore domestic and international destinations with curated holiday packages.",
    icon: Globe,
    href: "/tourism",
    features: ["Destination Planning", "Tour Packages", "Travel Assistance"],
    featured: false,
  },
  {
    id: 3,
    title: "Travel Booking",
    description: "Seamless flight, train, bus, and itinerary planning with dedicated support.",
    icon: Plane,
    href: "/travel-booking",
    features: ["Flight & Rail Booking", "Journey Planning", "Group Reservations"],
    featured: false,
  },
  {
    id: 4,
    title: "Accommodation",
    description: "Comfortable hotel, resort, and homestay reservations tailored to your budget.",
    icon: Hotel,
    href: "/accommodation",
    features: ["Room Reservations", "Verified Stays", "Flexible Check-In"],
    featured: false,
  },
  {
    id: 5,
    title: "Vehicle Services",
    description: "Reliable cars, SUVs, vans, and coaches for airport transfers and outstation trips.",
    icon: Car,
    href: "/vehicles",
    features: ["Chauffeur & Self-Drive", "Group Coaches", "Airport Transfers"],
    featured: false,
  },
  {
    id: 6,
    title: "Financial Services",
    description: "Trusted financial consultation, business support, and advisory guidance.",
    icon: Wallet,
    href: "/financial-services",
    features: ["Financial Consultation", "Business Support", "Advisory Help"],
    featured: false,
  },
  {
    id: 7,
    title: "Foreign Currency Exchange",
    description: "Competitive foreign currency exchange rates for travel and corporate needs.",
    icon: DollarSign,
    href: "/foreign-currency-exchange",
    features: ["Best Exchange Rates", "Multi-Currency Support", "Secure Process"],
    featured: false,
  },
  {
    id: 8,
    title: "Send Money Abroad",
    description: "Fast, compliant, and secure international remittance and wire transfers.",
    icon: Send,
    href: "/send-money-abroad",
    features: ["Global Remittance", "Fast Settlement", "Transparent Fees"],
    featured: false,
  },
  {
    id: 9,
    title: "Software Development",
    description: "Custom web applications, mobile apps, and scalable enterprise software.",
    icon: Code2,
    href: "/software-development",
    features: ["React & Python Apps", "Mobile Solutions", "Enterprise Systems"],
    featured: false,
  },
];

export default function Services() {
  return (
    <section
      className="relative section-padding"
      style={{ background: "var(--secondary-bg)" }}
      aria-labelledby="services-heading"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <SectionTitle
          badge="What We Offer"
          title="Our Professional Services"
          subtitle="RJ GROUPS brings multiple service categories together to make accessing different solutions easier and more convenient."
          headingLevel={2}
        />

        {/* SERVICES GRID - Compact, uniform card height */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          {services.map((service) => (
            <TiltCard key={service.id} className="mb-0">
              <div className="relative service-card group flex flex-col p-5 lg:p-6">
              {/* Top gold accent bar */}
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

              {/* ICON */}
              <div className="service-icon-wrapper mb-4">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </div>

              {/* TITLE */}
              <h3 className="text-lg font-bold mb-2 text-white">{service.title}</h3>

              {/* DESCRIPTION */}
              <p className="text-sm leading-relaxed text-[#b8b8b8] mb-4 flex-1">
                {service.description}
              </p>

              {/* FEATURES */}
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

              {/* BUTTON */}
              <Link
                href={service.href}
                className="service-cta mt-auto"
                aria-label={`View details about ${service.title}`}
              >
                <span>View Details</span>
                <span className="service-cta-arrow">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </TiltCard>
          ))}
        </motion.div>

        {/* BOTTOM CTA - Balanced Font & Compact Gaps */}
        <motion.div
          className="relative mt-12 rounded-2xl p-6 sm:p-8 lg:p-10 text-center overflow-hidden border border-[#d4af37]/30"
          style={{
            background:
              "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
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
        </motion.div>
      </div>
    </section>
  );
}

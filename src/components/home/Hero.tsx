"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, Users, Shield, Sparkles } from "lucide-react";

const trustHighlights = [
  {
    icon: Users,
    label: "9+ Core Services",
    description: "Recruitment, Tech, Travel & Finance",
  },
  {
    icon: Shield,
    label: "Dedicated Support",
    description: "Expert guidance at every step",
  },
  {
    icon: Sparkles,
    label: "Tailored Solutions",
    description: "Built for individuals & enterprises",
  },
];

const serviceImages = [
  { angle: 0, image: "/images/services/flight.jpg", label: "Air Travel" },
  { angle: 60, image: "/images/services/hotel.jpg", label: "Stays" },
  { angle: 120, image: "/images/services/vehicle.jpg", label: "Vehicles" },
  { angle: 180, image: "/images/services/finance.jpg", label: "Finance" },
  { angle: 240, image: "/images/services/recruitment.jpg", label: "Careers" },
  { angle: 300, image: "/images/services/tourism.jpg", label: "Tourism" },
];

const ORBIT_RADIUS = 148;
const ORBIT_IMAGE_SIZE = 74;
const HALF_SIZE = ORBIT_IMAGE_SIZE / 2;

const orbitPositions = serviceImages.map((service) => {
  const radians = (service.angle * Math.PI) / 180;
  const x = Math.round(Math.cos(radians) * ORBIT_RADIUS);
  const y = Math.round(Math.sin(radians) * ORBIT_RADIUS);
  return {
    label: service.label,
    image: service.image,
    left: `calc(50% + ${x - HALF_SIZE}px)`,
    top: `calc(50% + ${y - HALF_SIZE}px)`,
  };
});

export default function Hero() {
  return (
    <section className="hero-section hero-gradient-bg noise-overlay" aria-labelledby="hero-title">
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow orb-gold-hero" />
        <div className="orb-glow orb-gold-2" />
        <div className="absolute inset-0 grid-pattern-fine" />
      </div>

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 w-full">
        <div className="hero-grid">
          {/* LEFT CONTENT */}
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="hero-badge">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4af37]" />
              </span>
              <span className="text-xs sm:text-sm font-medium tracking-wide">
                Your Trusted Multi-Service Corporate Partner
              </span>
            </div>

            <h1 id="hero-title" className="hero-title">
              Multiple Services.
              <br />
              <span className="hero-title-gold">One Trusted Partner.</span>
            </h1>

            <p className="hero-description">
              RJ GROUPS brings together recruitment, software development, tourism,
              travel booking, accommodation, vehicle solutions, and financial services
              under one unified corporate platform.
            </p>

            <div className="hero-cta-group">
              <ButtonLink
                href="/services"
                className="btn-gold-lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Our Services
              </ButtonLink>
              <ButtonLink href="/enquiry" className="btn-outline-lg">
                Get a Free Enquiry
              </ButtonLink>
            </div>

            <div className="hero-benefits">
              {trustHighlights.map((item) => (
                <div key={item.label} className="benefit-card">
                  <div className="benefit-icon">
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="benefit-title">{item.label}</p>
                    <p className="benefit-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT CONTENT - ORBITAL SERVICE SHOWCASE */}
          <motion.div
            className="hero-visual py-4 lg:py-0"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            aria-hidden="true"
          >
            <div className="globe-container">
              <div className="globe-core">
                {/* Rotating subtle gold rings */}
                <div
                  className="globe-ring globe-ring-1"
                  style={{
                    boxShadow:
                      "0 0 60px rgba(212, 175, 55, 0.14), inset 0 0 60px rgba(212, 175, 55, 0.08)",
                  }}
                />
                <div className="globe-ring globe-ring-2" />
                <div className="globe-ring globe-ring-3" />

                {/* Central RJ GROUPS emblem */}
                <div className="hero-center-logo">
                  <Image
                    src="/images/Logo.png"
                    alt="RJ GROUPS Emblem"
                    width={62}
                    height={62}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Orbiting service photographs */}
                {orbitPositions.map((pos, index) => (
                  <div
                    key={pos.label}
                    className="orbit-service-position"
                    style={{ left: pos.left, top: pos.top }}
                  >
                    <motion.div
                      className="orbiting-service-image"
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        delay: index * 0.25,
                        duration: 4.5 + (index % 3),
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Image
                        src={pos.image}
                        alt={pos.label}
                        width={ORBIT_IMAGE_SIZE}
                        height={ORBIT_IMAGE_SIZE}
                        sizes="74px"
                        className="orbit-service-photo"
                      />
                      <span className="orbit-service-overlay">{pos.label}</span>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

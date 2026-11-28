"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/button";

import {
  ChevronDown,
  Users,
  Shield,
  Sparkles,
} from "lucide-react";

// ============================================
// TRUST HIGHLIGHTS
// ============================================

const trustHighlights = [
  {
    icon: Users,
    label: "Multiple Services",
    description: "Six diverse service categories",
  },
  {
    icon: Shield,
    label: "Professional Support",
    description: "Expert assistance across domains",
  },
  {
    icon: Sparkles,
    label: "Customer-Focused Solutions",
    description: "Tailored to your needs",
  },
];

// ============================================
// BACKGROUND PARTICLES
// ============================================

const particlePositions = [
  { left: "10%", top: "20%", delay: "1s", duration: "8s" },
  { left: "85%", top: "15%", delay: "3s", duration: "9s" },
  { left: "25%", top: "70%", delay: "5s", duration: "7s" },
  { left: "60%", top: "80%", delay: "2s", duration: "10s" },
  { left: "90%", top: "45%", delay: "4s", duration: "8s" },
  { left: "15%", top: "55%", delay: "6s", duration: "9s" },
  { left: "40%", top: "10%", delay: "1s", duration: "7s" },
  { left: "75%", top: "35%", delay: "3s", duration: "8s" },
  { left: "5%", top: "65%", delay: "2s", duration: "9s" },
  { left: "50%", top: "50%", delay: "4s", duration: "10s" },
  { left: "30%", top: "85%", delay: "5s", duration: "8s" },
  { left: "70%", top: "60%", delay: "1s", duration: "7s" },
  { left: "20%", top: "30%", delay: "3s", duration: "9s" },
  { left: "95%", top: "75%", delay: "2s", duration: "8s" },
  { left: "55%", top: "90%", delay: "4s", duration: "10s" },
];

// ============================================
// SERVICE IMAGES
// ============================================

const serviceImages = [
  { angle: 0, image: "/images/services/flight.jpg", label: "Air Travel" },
  { angle: 60, image: "/images/services/hotel.jpg", label: "Accommodation" },
  { angle: 120, image: "/images/services/vehicle.jpg", label: "Vehicle Services" },
  { angle: 180, image: "/images/services/finance.jpg", label: "Financial Services" },
  { angle: 240, image: "/images/services/recruitment.jpg", label: "Recruitment" },
  { angle: 300, image: "/images/services/power.jpg", label: "Power Services" },
];

const ORBIT_RADIUS = 150;
const ORBIT_IMAGE_SIZE = 80;
const HALF_SIZE = ORBIT_IMAGE_SIZE / 2;

// Precompute orbit positions as clean integers to prevent SSR/client hydration mismatch.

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

// ============================================
// MAIN HERO COMPONENT
// ============================================

export default function Hero() {
  return (
    <section className="hero-section hero-gradient-bg noise-overlay" aria-labelledby="hero-title">
      {/* ================================= */}
      {/* BACKGROUND DECORATIONS */}
      {/* ================================= */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          className="orb-glow orb-gold-hero mobile-orb-small"
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="orb-glow orb-gold-2 mobile-orb-small"
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="orb-glow orb-gold-3 mobile-orb-small"
          animate={{ scale: [1, 1.08, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        <div className="absolute inset-0 grid-pattern-fine" />

        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="hero-particle mobile-particle-small"
            style={{
              left: pos.left,
              top: pos.top,
              animationDelay: pos.delay,
              animationDuration: pos.duration,
            }}
          />
        ))}
      </div>

      {/* ================================= */}
      {/* HERO MAIN CONTAINER */}
      {/* ================================= */}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="hero-grid">

          {/* ================================= */}
          {/* LEFT CONTENT */}
          {/* ================================= */}

          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500" />
              </motion.span>
              <span className="text-sm font-medium">
                ✦ Your Trusted Multi-Service Partner
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              className="hero-title mobile-hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Multiple Services.
              <br />
              <span className="hero-title-gold">One Trusted Partner.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              RJ GROUPS brings together recruitment, tourism,
              travel booking, accommodation, vehicle solutions,
              and financial services under one trusted platform.
            </motion.p>

            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <ButtonLink
                href="/services"
                className="btn-gold-lg"
                rightIcon={<ChevronDown className="h-5 w-5" aria-hidden="true" />}
              >
                Explore Our Services
              </ButtonLink>
              <ButtonLink href="/enquiry" className="btn-outline-lg">
                Get a Free Enquiry
              </ButtonLink>
            </motion.div>

            <motion.div
              className="hero-benefits"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {trustHighlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="benefit-card mobile-benefit-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                >
                  <div className="benefit-icon">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="benefit-title">{item.label}</p>
                    <p className="benefit-desc">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mt-16 flex items-center justify-center mobile-scroll-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              transition={{ delay: 1.2, duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div className="flex flex-col items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                <span>Scroll to Explore</span>
                <ChevronDown className="h-5 w-5" aria-hidden="true" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ================================= */}
          {/* RIGHT CONTENT - CIRCULAR SERVICE IMAGES */}
          {/* ================================= */}

          <motion.div
            className="hero-visual mb-20 lg:mb-0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            aria-hidden="true"
          >
            <div className="globe-container mobile-globe-small">
              <div className="globe-core">
                {/* Globe rings behind */}
                <motion.div
                  className="globe-ring globe-ring-1"
                  style={{
                    boxShadow: "0 0 80px rgba(212, 175, 55, 0.2), inset 0 0 80px rgba(212, 175, 55, 0.1)",
                  }}
                />
                <motion.div className="globe-ring globe-ring-2" />
                <motion.div className="globe-ring globe-ring-3" />

                {/* Central RJ GROUPS logo */}
                <div className="hero-center-logo">
                  <Image
                    src="/images/Logo.png"
                    alt="RJ GROUPS Official Logo"
                    width={60}
                    height={60}
                    className="rounded-full object-cover"
                    style={{ border: "3px solid var(--gold)", background: "var(--background)" }}
                  />
                </div>

                {/* Orbiting service photographs */}
                {orbitPositions.map((pos, index) => {
                  return (
                    <div
                      key={pos.label}
                      className="orbit-service-position"
                      style={{ left: pos.left, top: pos.top }}
                    >
                      <motion.div
                        className="orbiting-service-image"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{
                          opacity: 1,
                          scale: [1, 1.05, 1],
                          y: [0, -8, 0],
                        }}
                        transition={{
                          delay: 1 + index * 0.2,
                          duration: 5 + index,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Image
                          src={pos.image}
                          alt={pos.label}
                          width={ORBIT_IMAGE_SIZE}
                          height={ORBIT_IMAGE_SIZE}
                          sizes="(max-width: 768px) 60px, 80px"
                          className="orbit-service-photo"
                        />
                        <div className="orbit-service-overlay">{pos.label}</div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              <GeometricShape size={120} top={-20} right={-20} delay={0} />
              <GeometricShape size={80} bottom={-10} left={-10} delay={2} />
              <GeometricShape size={60} top={50} right={50} delay={4} />
              <GeometricShape size={40} bottom={80} right={80} delay={6} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// ============================================
// ORBITING SERVICE IMAGE COMPONENT
// ============================================

function GeometricShape({
  size,
  top,
  right,
  bottom,
  left,
  delay,
}: {
  size: number;
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
  delay: number;
}) {
  const shapes = [
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
    "polygon(50% 0%, 100% 100%, 0% 100%)",
    "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
  ];

  const shapeIndex = Math.floor(delay * 10) % shapes.length;
  const shape = shapes[shapeIndex];

  return (
    <motion.div
      className="geometric-shape"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        top: top !== undefined ? `${top}px` : undefined,
        right: right !== undefined ? `${right}px` : undefined,
        bottom: bottom !== undefined ? `${bottom}px` : undefined,
        left: left !== undefined ? `${left}px` : undefined,
        clipPath: shape,
      }}
      initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
      animate={{ opacity: [0.4, 0.6, 0.4], scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
      transition={{ delay: 1.5 + delay * 0.3, duration: 10 + delay, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    />
  );
}

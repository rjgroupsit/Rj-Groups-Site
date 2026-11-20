"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/button";
import { ChevronDown, Users, Shield, Sparkles, Globe as GlobeIcon, Plane, Hotel, Car, Wallet, Zap, Briefcase } from "lucide-react";

const trustHighlights = [
  { icon: Users, label: "Multiple Services", description: "Six diverse service categories" },
  { icon: Shield, label: "Professional Support", description: "Expert assistance across domains" },
  { icon: Sparkles, label: "Customer-Focused Solutions", description: "Tailored to your needs" },
];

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

export default function Hero() {
  return (
    <section className="hero-section hero-gradient-bg noise-overlay" aria-labelledby="hero-title">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Glowing orbs */}
        <motion.div
          className="orb-glow orb-gold-hero"
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="orb-glow orb-gold-2"
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="orb-glow orb-gold-3"
          animate={{ scale: [1, 1.08, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern-fine" />

        {/* Floating particles */}
        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="hero-particle"
            style={{
              left: pos.left,
              top: pos.top,
              animationDelay: pos.delay,
              animationDuration: pos.duration,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="hero-grid">
          {/* LEFT CONTENT */}
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* BADGE */}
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
              <span className="text-sm font-medium">✦ Your Trusted Multi-Service Partner</span>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              id="hero-title"
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Multiple Services.
              <br />
              <span className="hero-title-gold">One Trusted Partner.</span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              RJ GROUPS brings together recruitment, tourism, travel booking, accommodation, vehicle solutions, and financial services under one trusted platform.
            </motion.p>

            {/* CTA BUTTONS */}
            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <ButtonLink href="/services" className="btn-gold-lg" rightIcon={<ChevronDown className="h-5 w-5" aria-hidden="true" />}>
                Explore Our Services
              </ButtonLink>
              <ButtonLink href="/enquiry" className="btn-outline-lg">
                Get a Free Enquiry
              </ButtonLink>
            </motion.div>

            {/* TRUST HIGHLIGHTS */}
            <motion.div
              className="hero-benefits"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {trustHighlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="benefit-card"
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

            {/* SCROLL INDICATOR */}
            <motion.div
              className="mt-16 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              transition={{ delay: 1.2, duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                className="flex flex-col items-center gap-2 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                <span>Scroll to Explore</span>
                <ChevronDown className="h-5 w-5" aria-hidden="true" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT - 3D Visual Composition */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            aria-hidden="true"
          >
            <div className="globe-container">
              {/* Central glowing globe */}
              <div className="globe-core">
                {/* Outer glow rings */}
                <motion.div
                  className="globe-ring globe-ring-1"
                  style={{ boxShadow: "0 0 80px rgba(212, 175, 55, 0.2), inset 0 0 80px rgba(212, 175, 55, 0.1)" }}
                />
                <motion.div className="globe-ring globe-ring-2" />
                <motion.div className="globe-ring globe-ring-3" />

                {/* Central sphere */}
                <motion.div
                  className="globe-sphere"
                  animate={{ scale: [1, 1.02, 1], boxShadow: ["0 0 80px rgba(212, 175, 55, 0.3)", "0 0 120px rgba(212, 175, 55, 0.5)", "0 0 80px rgba(212, 175, 55, 0.3)"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <GlobeIcon className="h-20 w-20" style={{ color: "var(--gold)", filter: "drop-shadow(0 0 20px rgba(212, 175, 55, 0.5))" }} aria-hidden="true" />
                </motion.div>

                {/* Orbiting elements */}
                <OrbitingElement angle={0} radius={160} delay={0} icon={Plane} size={10} />
                <OrbitingElement angle={60} radius={160} delay={1} icon={Hotel} size={10} />
                <OrbitingElement angle={120} radius={160} delay={2} icon={Car} size={10} />
                <OrbitingElement angle={180} radius={160} delay={3} icon={Wallet} size={10} />
                <OrbitingElement angle={240} radius={160} delay={4} icon={Users} size={10} />
                <OrbitingElement angle={300} radius={160} delay={5} icon={Zap} size={10} />
              </div>

              {/* Geometric shapes */}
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

function OrbitingElement({ angle, radius, delay, icon: Icon, size }: { angle: number; radius: number; delay: number; icon: React.FC<React.SVGProps<SVGSVGElement>>; size: number }) {
  // Pre-calculated positions to ensure server/client hydration match
  // Using fixed precision to avoid floating-point differences
  const positions: Record<number, { x: number; y: number }> = {
    0: { x: 160, y: 0 },
    60: { x: 80, y: 138.564 },
    120: { x: -80, y: 138.564 },
    180: { x: -160, y: 0 },
    240: { x: -80, y: -138.564 },
    300: { x: 80, y: -138.564 },
  };

  const pos = positions[angle] || { x: 0, y: 0 };
  const x = pos.x;
  const y = pos.y;

  return (
    <motion.div
      className="orbiting-icon"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
        width: `${size * 4}px`,
        height: `${size * 4}px`,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: [0, 10, -10, 0],
        y: [0, -10, 10, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        delay: 1 + delay * 0.2,
        duration: 5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Icon className={`h-${size} w-${size}`} style={{ color: "#D4AF37" }} aria-hidden="true" />
    </motion.div>
  );
}

function GeometricShape({ size, top, right, bottom, left, delay }: { size: number; top?: number; right?: number; bottom?: number; left?: number; delay: number }) {
  const shapes = ["polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", "polygon(50% 0%, 100% 100%, 0% 100%)", "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)"];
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
      animate={{
        opacity: [0.4, 0.6, 0.4],
        scale: [1, 1.1, 1],
        rotate: [0, 180, 360],
      }}
      transition={{
        delay: 1.5 + delay * 0.3,
        duration: 10 + delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
    />
  );
}
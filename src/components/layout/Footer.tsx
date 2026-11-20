"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Send, Globe, Users, Shield, Sparkles } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Enquiry", href: "/enquiry" },
];

const serviceLinks = [
  { name: "Recruitment", href: "/recruitment" },
  { name: "Tourism", href: "/tourism" },
  { name: "Travel Booking", href: "/travel-booking" },
  { name: "Accommodation", href: "/accommodation" },
  { name: "Vehicles", href: "/vehicles" },
  { name: "Financial Services", href: "/financial-services" },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com", icon: Users, color: "hover:text-blue-400" },
  { name: "Twitter", href: "https://twitter.com", icon: Send, color: "hover:text-sky-400" },
  { name: "GitHub", href: "https://github.com", icon: Globe, color: "hover:text-gray-400" },
  { name: "Email", href: "mailto:info@rj-groups.com", icon: Mail, color: "hover:text-orange-400" },
  { name: "Support", href: "https://wa.me", icon: Shield, color: "hover:text-green-400" },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative" style={{ background: "var(--background)" }}>
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow orb-gold" style={{ top: "-200px", right: "-200px", width: "500px", height: "500px" }} />
      </div>

      {/* MAIN FOOTER */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* COMPANY INFORMATION */}
          <motion.div className="lg:col-span-1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label="RJ GROUPS - Home">
              <motion.div
                className="flex items-center justify-center rounded-xl"
                style={{
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  width: "48px",
                  height: "48px",
                }}
                whileHover={{ scale: 1.05, rotate: 3 }}
                aria-hidden="true"
              >
                <span className="font-bold text-xl text-[#080808]">RJ</span>
              </motion.div>
              <div>
                <h2 className="font-bold text-xl" style={{ color: "var(--text-primary)" }}>
                  RJ GROUPS
                </h2>
                <p className="text-xs -mt-0.5" style={{ color: "var(--gold)" }}>
                  Multi-Service Partner
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
              RJ GROUPS brings together recruitment, tourism, travel booking, accommodation, vehicle services, and financial services under one trusted platform.
            </p>

            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              Your Trusted Partner.
            </p>

            {/* Social links */}
            <div className="mt-8 flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`p-2 rounded-xl transition-all duration-300 flex items-center justify-center ${social.color}`}
                  style={{
                    background: "rgba(212, 175, 55, 0.1)",
                    border: "1px solid rgba(212, 175, 55, 0.2)",
                    color: "var(--text-muted)",
                  }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <h3 className="font-semibold text-lg mb-6" style={{ color: "var(--text-primary)" }}>
              Quick Links
            </h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3" role="list">
                {quickLinks.map((link, index) => (
                  <motion.li key={link.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.05 }}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm transition-all duration-300 group"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.name}
                      <motion.div
                        className="w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100"
                        style={{ background: "rgba(212, 175, 55, 0.2)", border: "1px solid rgba(212, 175, 55, 0.3)" }}
                        whileHover={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="h-3 w-3" style={{ color: "var(--gold)" }} aria-hidden="true" />
                      </motion.div>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* OUR SERVICES */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="font-semibold text-lg mb-6" style={{ color: "var(--text-primary)" }}>
              Our Services
            </h3>
            <nav aria-label="Our services">
              <ul className="space-y-3" role="list">
                {serviceLinks.map((link, index) => (
                  <motion.li key={link.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + index * 0.05 }}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm transition-all duration-300 group"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.name}
                      <motion.div
                        className="w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100"
                        style={{ background: "rgba(212, 175, 55, 0.2)", border: "1px solid rgba(212, 175, 55, 0.3)" }}
                        whileHover={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="h-3 w-3" style={{ color: "var(--gold)" }} aria-hidden="true" />
                      </motion.div>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* CONTACT INFORMATION */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <h3 className="font-semibold text-lg mb-6" style={{ color: "var(--text-primary)" }}>
              Contact Information
            </h3>
            <address className="not-italic space-y-4" style={{ color: "var(--text-secondary)" }}>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 p-2 rounded-lg" style={{ background: "rgba(212, 175, 55, 0.1)", color: "var(--gold)" }}>
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Visit Us</p>
                  <p className="text-sm mt-0.5">Contact us for our office location.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 p-2 rounded-lg" style={{ background: "rgba(212, 175, 55, 0.1)", color: "var(--gold)" }}>
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <a
                  href="mailto:info@rj-groups.com"
                  className="text-sm transition-colors group"
                  style={{ color: "var(--text-secondary)" }}
                >
                  info@rj-groups.com
                  <motion.span
                    className="ml-1 opacity-0 group-hover:opacity-100"
                    style={{ color: "var(--gold)" }}
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 p-2 rounded-lg" style={{ background: "rgba(212, 175, 55, 0.1)", color: "var(--gold)" }}>
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <a
                  href="tel:+910000000000"
                  className="text-sm transition-colors group"
                  style={{ color: "var(--text-secondary)" }}
                >
                  +91 00000 00000
                  <motion.span
                    className="ml-1 opacity-0 group-hover:opacity-100"
                    style={{ color: "var(--gold)" }}
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.span>
                </a>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex-shrink-0 p-2 rounded-lg" style={{ background: "rgba(212, 175, 55, 0.1)", color: "var(--gold)" }}>
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors group"
                  style={{ color: "var(--text-secondary)" }}
                >
                  WhatsApp Support
                  <motion.span
                    className="ml-1 opacity-0 group-hover:opacity-100"
                    style={{ color: "var(--gold)" }}
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.span>
                </a>
              </div>
            </address>
          </motion.div>
        </motion.div>

        {/* GOLD DIVIDER */}
        <motion.div
          className="mt-12 lg:mt-16 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="gold-line" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-1.5" style={{ background: "linear-gradient(90deg, var(--gold), var(--gold-light))", borderRadius: "2px" }} />
        </motion.div>

        {/* COPYRIGHT SECTION */}
        <motion.div
          className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm text-center md:text-left" style={{ color: "var(--text-muted)" }}>
            © {currentYear} RJ GROUPS. All Rights Reserved.
          </p>

          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-sm transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Terms & Conditions
            </Link>
            <Link
              href="/enquiry"
              className="text-sm transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Enquiry
            </Link>
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}
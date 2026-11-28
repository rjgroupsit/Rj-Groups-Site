"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Sparkles, Users, Send, Globe } from "lucide-react";
import { EMAIL, EMAIL_LINK, PHONE_NUMBERS, PHONE_LINKS, GOOGLE_MAPS_LINK, SERVICES } from "@/lib/constants";
import Logo from "@/components/ui/Logo";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Enquiry", href: "/enquiry" },
];

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com", icon: Users },
  { name: "Instagram", href: "https://instagram.com", icon: Send },
  { name: "LinkedIn", href: "https://linkedin.com", icon: Globe },
  { name: "YouTube", href: "https://youtube.com", icon: Mail },
];

const whatsappNumber = "919443679373";
const whatsappLink = `https://wa.me/${whatsappNumber}`;

const addressLines = [
  "Enrich Point, 13/4/A3,",
  "Opposite Venkateshwara Jewellery,",
  "Tritapuram, Kuzhithurai Post – 629163,",
  "Kanyakumari District, Tamil Nadu, India.",
];

export default function Footer() {
  const currentYear = 2026;

  const serviceLinks = SERVICES.map((service) => ({
    name: service.title,
    href: service.href,
  }));

  return (
    <footer className="relative bg-white text-[#171717]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#FFF1C2]/30 to-transparent" />
      </div>

      <div className="relative w-full max-w-[1240px] mx-auto px-[24px] py-[60px] lg:py-[96px]">
        <motion.div
          className="footer-grid gap-[32px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* COLUMN 1 - COMPANY INFORMATION */}
          <motion.div
            className="border-r border-[#E5C15B]/30 pr-[32px] lg:pr-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/" className="flex items-center gap-3 mb-4" aria-label="RJ GROUPS - Home">
              <Logo variant="footer" showFullName={false} />
            </Link>

            <p className="text-sm font-semibold text-[#171717] mb-2 tracking-tight">
              CONSULTANCY AND TRAVEL AGENCY PRIVATE LIMITED
            </p>

            <p className="text-sm leading-relaxed mb-6 text-[#454545]">
              RJ GROUPS brings together recruitment, tourism, travel booking,
              accommodation, vehicle services, and financial services under one trusted platform.
            </p>

            <p className="text-sm font-medium text-[#171717] mb-6">
              Your Trusted Partner.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{ background: "#FFF1C2", border: "1px solid #E5B52F", color: "#171717" }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* COLUMN 2 - QUICK LINKS */}
          <motion.div
            className="border-r border-[#E5C15B]/30 pr-[32px] lg:pr-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h3 className="font-semibold text-lg mb-6 text-[#171717]">
              Quick Links
            </h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3" role="list">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm transition-all duration-300 group"
                      style={{ color: "#454545" }}
                    >
                      {link.name}
                      <motion.div
                        className="w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100"
                        style={{ background: "#FFF1C2", border: "1px solid #E5B52F" }}
                        whileHover={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="h-3 w-3" style={{ color: "#D4AF37" }} aria-hidden="true" />
                      </motion.div>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* COLUMN 3 - OUR SERVICES */}
          <motion.div
            className="border-r border-[#E5C15B]/30 pr-[32px] lg:pr-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-lg mb-6 text-[#171717]">
              Our Services
            </h3>
            <nav aria-label="Our services">
              <ul className="space-y-3" role="list">
                {serviceLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm transition-all duration-300 group"
                      style={{ color: "#454545" }}
                    >
                      {link.name}
                      <motion.div
                        className="w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100"
                        style={{ background: "#FFF1C2", border: "1px solid #E5B52F" }}
                        whileHover={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowRight className="h-3 w-3" style={{ color: "#D4AF37" }} aria-hidden="true" />
                      </motion.div>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* COLUMN 4 - CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <h3 className="font-semibold text-lg mb-6 text-[#171717]">
              Contact Information
            </h3>
            <div className="contact-grid gap-[16px]">
              <motion.div
                className="flex items-start gap-3 min-h-[115px] w-full p-[18px] rounded-[18px] bg-[#FFF1C2] border border-[#E5B52F]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex-shrink-0 w-[48px] h-[48px] p-2 rounded-lg bg-[#FFF1C2]/50 border border-[#E5B52F]">
                  <MapPin className="h-5 w-5 text-[#171717]" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#171717] leading-none mb-1">Visit Us</p>
                  <a
                    href={GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#454545] leading-relaxed block hover:text-[#D4AF37] transition-colors"
                    dangerouslySetInnerHTML={{ __html: addressLines.join("<br>") }}
                  />
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-3 min-h-[115px] w-full p-[18px] rounded-[18px] bg-[#FFF1C2] border border-[#E5B52F]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex-shrink-0 w-[48px] h-[48px] p-2 rounded-lg bg-[#FFF1C2]/50 border border-[#E5B52F]">
                  <Phone className="h-5 w-5 text-[#171717]" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#171717] leading-none mb-2">Phone / Enquiries</p>
                  <div className="space-y-1">
                    {PHONE_NUMBERS.map((phone, index) => (
                      <a
                        key={phone}
                        href={PHONE_LINKS[index]}
                        className="text-sm text-[#454545] leading-relaxed block hover:text-[#D4AF37] transition-colors"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-3 min-h-[115px] w-full p-[18px] rounded-[18px] bg-[#FFF1C2] border border-[#E5B52F]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex-shrink-0 w-[48px] h-[48px] p-2 rounded-lg bg-[#FFF1C2]/50 border border-[#E5B52F]">
                  <Mail className="h-5 w-5 text-[#171717]" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#171717] leading-none mb-1">Email Us</p>
                  <a
                    href={EMAIL_LINK}
                    className="text-sm text-[#454545] leading-relaxed block hover:text-[#D4AF37] transition-colors break-words"
                  >
                    {EMAIL}
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-3 min-h-[115px] w-full p-[18px] rounded-[18px] bg-[#FFF1C2] border border-[#E5B52F]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex-shrink-0 w-[48px] h-[48px] p-2 rounded-lg bg-[#E8F5E9] border border-[#2E7D32]">
                  <Sparkles className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#171717] leading-none mb-1">WhatsApp Support</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#454545] leading-relaxed block hover:text-[#D4AF37] transition-colors"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-[32px] relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="h-[1px] bg-gradient-to-r from-transparent via-[#E5B52F] to-transparent mx-[32px]" />
        </motion.div>

        <motion.div
          className="mt-[32px] flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm text-center md:text-left text-[#454545]">
            © {currentYear} RJ GROUPS. All Rights Reserved.
          </p>

          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm transition-colors hover:text-[#D4AF37]"
              style={{ color: "#454545" }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-sm transition-colors hover:text-[#D4AF37]"
              style={{ color: "#454545" }}
            >
              Terms & Conditions
            </Link>
            <Link
              href="/enquiry"
              className="text-sm transition-colors hover:text-[#D4AF37]"
              style={{ color: "#454545" }}
            >
              Enquiry
            </Link>
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}

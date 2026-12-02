"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/TiltCard";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { EMAIL, EMAIL_LINK, PHONE_NUMBERS, PHONE_LINKS, OFFICE_ADDRESS, GOOGLE_MAPS_LINK } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppFloatingButton";

const whatsappLink =
  "https://wa.me/919443679373?text=Hello%20RJ%20GROUPS%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.";

export default function ContactCTA() {
  return (
    <section
      className="relative section-padding overflow-hidden"
      style={{ background: "var(--secondary-bg)" }}
      aria-labelledby="contact-cta-heading"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN CONTENT */}
        <motion.div
          className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          {/* LEFT CONTENT */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-4 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">Get In Touch With Us</span>
            </div>

            <h2
              id="contact-cta-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold leading-tight text-white"
            >
              Let&apos;s Make Your Next Move Easy
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed max-w-xl text-[#b8b8b8]">
              Looking for reliable corporate, IT, recruitment, travel, or financial services?
              Connect with our team and discover tailored solutions that match your goals.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <ButtonLink
                href="/contact"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Contact Us
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="md">
                Explore Services
              </ButtonLink>
            </div>
          </div>

          {/* RIGHT CONTACT CARD */}
          <div className="relative p-6 sm:p-7 rounded-2xl card-gold-gradient space-y-3.5">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-white">Talk to Our Team</h3>
              <p className="text-xs sm:text-sm text-[#b8b8b8] mt-1">
                Reach out directly via email, phone, or WhatsApp for immediate assistance.
              </p>
            </div>

            {/* EMAIL */}
            <a
              href={EMAIL_LINK}
              className="flex items-center gap-3.5 p-3.5 rounded-xl card-inner-white hover:border-[#d4af37]/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 icon-gold-wrapper">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#888888]">
                  Email Us
                </p>
                <p className="text-sm font-semibold text-[#f3d56f] truncate">{EMAIL}</p>
              </div>
            </a>

            {/* PHONE */}
            <div className="flex items-start gap-3.5 p-3.5 rounded-xl card-inner-white">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 icon-gold-wrapper">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#888888] mb-1">
                  Phone / Enquiries
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {PHONE_NUMBERS.map((phone, index) => (
                    <a
                      key={phone}
                      href={PHONE_LINKS[index]}
                      className="text-sm font-semibold text-[#f3d56f] hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-3.5 rounded-xl card-inner-white hover:border-[#25D366]/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30">
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#888888]">
                  WhatsApp Support
                </p>
                <p className="text-sm font-semibold text-[#4ade80]">Chat with us on WhatsApp</p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* QUICK CONTACT CARDS */}
        <div className="grid sm:grid-cols-3 gap-5">
          <TiltCard className="mb-0">
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl card-light-gold group block"
            >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 icon-gold-wrapper">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold mb-1.5 text-white">Visit Us</h3>
            <p className="text-xs sm:text-sm text-[#b8b8b8] leading-relaxed">{OFFICE_ADDRESS}</p>
            </a>
          </TiltCard>

          <TiltCard className="mb-0">
            <a href={EMAIL_LINK} className="p-5 rounded-2xl card-light-gold group block">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 icon-gold-wrapper">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold mb-1.5 text-white">Email Us</h3>
              <p className="text-xs sm:text-sm text-[#f3d56f]">{EMAIL}</p>
            </a>
          </TiltCard>

          <TiltCard className="mb-0">
            <a href={PHONE_LINKS[0]} className="p-5 rounded-2xl card-light-gold group block">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 icon-gold-wrapper">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold mb-1.5 text-white">Call Us</h3>
              <p className="text-xs sm:text-sm text-[#b8b8b8] leading-relaxed">
                {PHONE_NUMBERS.join(" • ")}
              </p>
            </a>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

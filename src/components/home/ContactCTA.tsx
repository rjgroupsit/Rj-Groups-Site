"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Mail, Phone, MessageSquare, MapPin, ArrowRight, Sparkles } from "lucide-react";

interface ContactDetails {
  phone: string;
  email: string;
  heading: string;
  description: string;
}

const contactDetails: ContactDetails = {
  phone: "+91 00000 00000",
  email: "info@rj-groups.com",
  heading: "Let's Make Your Next Move Easy!",
  description: "Looking for reliable services? RJ GROUPS is here to help. Connect with our team and discover solutions that match your requirements.",
};

const validateContactDetails = (details: ContactDetails): boolean => {
  const validPhone = /^\+?[0-9\s()-]{10,18}$/.test(details.phone.trim());
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email.trim());
  const validHeading = details.heading.trim().length >= 5;
  const validDescription = details.description.trim().length >= 20;
  return validPhone && validEmail && validHeading && validDescription;
};

const phoneNumber = contactDetails.phone.replace(/[^\d+]/g, "");

export default function ContactCTA() {
  const isValid = validateContactDetails(contactDetails);

  return (
    <section className="relative section-padding overflow-hidden" style={{ background: "var(--background)" }} aria-labelledby="contact-cta-heading">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.15 }} />
        <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "-100px", left: "-100px", opacity: 0.1 }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isValid ? (
          <motion.div className="text-center p-8 rounded-2xl" style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.3)", color: "#ef4444" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Sparkles className="h-8 w-8 mx-auto mb-4" aria-hidden="true" />
            <p>Contact information needs to be configured. Please check your company email, phone number and content.</p>
          </motion.div>
        ) : (
          <>
            {/* MAIN CONTENT */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              {/* LEFT CONTENT */}
              <div>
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
                  <span className="text-sm font-medium">Get In Touch With Us</span>
                </motion.div>

                <motion.h2
                  id="contact-cta-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight"
                  style={{ color: "var(--text-primary)" }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {contactDetails.heading}
                </motion.h2>

                <motion.p className="mt-6 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  {contactDetails.description}
                </motion.p>

                {/* CTA BUTTONS */}
                <motion.div className="flex flex-col sm:flex-row gap-4 mt-9" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                    Contact Us
                  </ButtonLink>
                  <ButtonLink href="/services" variant="outline" size="lg">
                    Explore Services
                  </ButtonLink>
                </motion.div>
              </div>

              {/* RIGHT CONTACT CARD */}
              <motion.div
                className="relative p-7 lg:p-10 rounded-3xl glass-strong"
                style={{
                  background: "rgba(23, 23, 23, 0.9)",
                  border: "1px solid rgba(255, 106, 0, 0.2)",
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                }}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  <motion.div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
                    style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                    whileHover={{ scale: 1.05, rotate: 3 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Mail className="h-7 w-7" aria-hidden="true" />
                  </motion.div>

                  <motion.h3 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                    Talk to Our Team
                  </motion.h3>

                  <motion.p className="text-gray-600 mt-3 leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>
                    Have questions or need assistance? Reach out to us using the contact details below.
                  </motion.p>
                </motion.div>

                {/* EMAIL */}
                <motion.a
                  href={`mailto:${contactDetails.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group mb-4"
                  style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border)" }}
                  whileHover={{ x: 4, background: "rgba(255, 106, 0, 0.1)", borderColor: "rgba(255, 106, 0, 0.3)" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Mail className="h-6 w-6" aria-hidden="true" />
                  </motion.div>

                  <div className="min-w-0">
                    <motion.p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                      Email Us
                    </motion.p>
                    <motion.p className="font-semibold break-all group-hover:opacity-80" style={{ color: "var(--primary-orange)" }}>
                      {contactDetails.email}
                    </motion.p>
                  </div>
                </motion.a>

                {/* PHONE */}
                <motion.a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group mb-4"
                  style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border)" }}
                  whileHover={{ x: 4, background: "rgba(255, 106, 0, 0.1)", borderColor: "rgba(255, 106, 0, 0.3)" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Phone className="h-6 w-6" aria-hidden="true" />
                  </motion.div>

                  <div>
                    <motion.p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                      Call Us
                    </motion.p>
                    <motion.p className="font-semibold group-hover:opacity-80" style={{ color: "var(--primary-orange)" }}>
                      {contactDetails.phone}
                    </motion.p>
                  </div>
                </motion.a>

                {/* WHATSAPP */}
                <motion.a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group mb-6"
                  style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid var(--border)" }}
                  whileHover={{ x: 4, background: "rgba(37, 211, 102, 0.1)", borderColor: "rgba(37, 211, 102, 0.3)" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                    style={{ background: "rgba(37, 211, 102, 0.15)", color: "#25D366" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MessageSquare className="h-6 w-6" aria-hidden="true" />
                  </motion.div>

                  <div>
                    <motion.p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                      WhatsApp Support
                    </motion.p>
                    <motion.p className="font-semibold group-hover:opacity-80" style={{ color: "#25D366" }}>
                      Chat with us on WhatsApp
                    </motion.p>
                  </div>
                </motion.a>

                {/* CONTACT NOTE */}
                <motion.div className="pt-6 border-t flex items-center gap-3" style={{ borderColor: "var(--border)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                  <motion.div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(37, 211, 102, 0.15)", color: "#25D366" }}>
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                  <motion.p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    We are ready to assist with your enquiries.
                  </motion.p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* QUICK CONTACT CARDS */}
            <motion.div
              className="grid sm:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <QuickContactCard
                title="Visit Us"
                description="Contact us for our office location"
                icon={MapPin}
                color="var(--primary-orange)"
                delay={0}
              />
              <QuickContactCard
                title="Email Us"
                description={contactDetails.email}
                icon={Mail}
                color="var(--primary-orange)"
                href={`mailto:${contactDetails.email}`}
                delay={0.1}
              />
              <QuickContactCard
                title="Call Us"
                description={contactDetails.phone}
                icon={Phone}
                color="var(--primary-orange)"
                href={`tel:${phoneNumber}`}
                delay={0.2}
              />
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}

function QuickContactCard({ title, description, icon: Icon, color, href, delay }: { title: string; description: string; icon: React.ComponentType<{ className?: string }>; color: string; href?: string; delay: number }) {
  return (
    <motion.div
      className={`relative p-6 rounded-2xl glass-strong group transition-all duration-300 ${href ? "cursor-pointer" : ""}`}
      style={{ border: "1px solid var(--border)" }}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + delay, duration: 0.5 }}
    >
      <motion.div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `rgba(255, 106, 0, 0.15)`, color }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </motion.div>

      <motion.h3 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>
        {title}
      </motion.h3>

      {href ? (
        <motion.a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="text-sm transition-colors group"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
          <motion.span
            className="ml-1 inline-block opacity-0 group-hover:opacity-100"
            style={{ color }}
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </motion.a>
      ) : (
        <motion.p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
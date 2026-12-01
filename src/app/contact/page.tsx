"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/input";
import { ButtonLink } from "@/components/ui/button";
import { useNotify } from "@/components/ui/notification";
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, Send, Clock, ExternalLink } from "lucide-react";
import { EMAIL, EMAIL_LINK, PHONE_NUMBERS, PHONE_LINKS, OFFICE_ADDRESS, GOOGLE_MAPS_LINK, SERVICE_OPTIONS } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppFloatingButton";

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  service: string;
  message: string;
  privacyAccepted: boolean;
}

interface ContactErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  privacyAccepted?: string;
}

const initialState: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  service: "",
  message: "",
  privacyAccepted: false,
};

const whatsappLink =
  "https://wa.me/919443679373?text=Hello%20RJ%20GROUPS%2C%20I%20would%20like%20to%20get%20in%20touch.";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO & MAIN CONTACT GRID */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-12 lg:pb-16"
        style={{ background: "var(--background)" }}
        aria-labelledby="contact-hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow orb-gold" style={{ opacity: 0.12 }} />
          <div className="orb-glow orb-gold-2" style={{ opacity: 0.08 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            className="max-w-2xl mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-4 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">Get In Touch</span>
            </div>

            <h1
              id="contact-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-white"
            >
              Contact <span className="gradient-gold-text">RJ GROUPS</span>
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              Have questions or need tailored service assistance? Reach out directly via phone,
              email, or WhatsApp, or send us a message using the form.
            </p>
          </motion.div>

          {/* 12-COLUMN ALIGNED CONTACT GRID */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: STACKED CONTACT CARDS (5 COLS) */}
            <motion.div
              className="lg:col-span-5 space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* PHONE CARD */}
              <div className="p-5 rounded-2xl card-light-gold">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 icon-gold-wrapper">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold text-white mb-2">Phone / Enquiries</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {PHONE_NUMBERS.map((phone, index) => (
                        <a
                          key={phone}
                          href={PHONE_LINKS[index]}
                          className="text-sm font-medium text-[#f3d56f] hover:text-white transition-colors whitespace-nowrap"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* EMAIL CARD */}
              <div className="p-5 rounded-2xl card-light-gold">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 icon-gold-wrapper">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold text-white mb-1">Email Address</h2>
                    <a
                      href={EMAIL_LINK}
                      className="text-sm font-medium text-[#f3d56f] hover:text-white transition-colors break-all"
                    >
                      {EMAIL}
                    </a>
                    <p className="text-xs text-[#888888] mt-1">We respond within 24 business hours</p>
                  </div>
                </div>
              </div>

              {/* OFFICE ADDRESS CARD */}
              <div className="p-5 rounded-2xl card-light-gold">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 icon-gold-wrapper">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold text-white mb-1">Head Office</h2>
                    <p className="text-sm text-[#b8b8b8] leading-relaxed">{OFFICE_ADDRESS}</p>
                    <a
                      href={GOOGLE_MAPS_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f3d56f] hover:underline mt-2.5"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* WHATSAPP QUICK SUPPORT CARD */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 rounded-2xl card-light-gold border-[#25D366]/30 hover:border-[#25D366]/60 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-[#25D366]/15 border border-[#25D366]/35">
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base font-bold text-white">WhatsApp Instant Support</h2>
                    <p className="text-xs text-[#4ade80] mt-0.5">Chat directly with our support desk</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#4ade80] shrink-0" aria-hidden="true" />
                </div>
              </a>
            </motion.div>

            {/* RIGHT COLUMN: CONTACT FORM (7 COLS) */}
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="relative p-6 sm:p-8 rounded-2xl card-gold-gradient">
                <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-[#d4af37]/20">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center icon-gold-wrapper shrink-0">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Send Us a Message</h2>
                    <p className="text-xs sm:text-sm text-[#b8b8b8] mt-0.5">
                      Fill in your details below and our team will respond promptly.
                    </p>
                  </div>
                </div>

                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OFFICE HOURS */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="hours-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Availability"
            title="Office Hours"
            subtitle="Our team is available during the following hours to assist you."
            headingLevel={2}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {[
              { days: "Monday – Saturday", hours: "09:00 AM – 06:00 PM IST", icon: Clock },
              { days: "Sunday", hours: "Closed (Office)", icon: Clock },
              { days: "Urgent Assistance", hours: "24/7 WhatsApp Support", icon: MessageSquare },
            ].map((item) => (
              <div key={item.days} className="p-6 text-center card-light-gold rounded-2xl">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3.5 icon-gold-wrapper">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold mb-1 text-white">{item.days}</h3>
                <p className="text-sm text-[#b8b8b8]">{item.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby="contact-cta-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="relative max-w-4xl mx-auto rounded-2xl p-6 sm:p-8 lg:p-10 overflow-hidden border border-[#d4af37]/30"
            style={{
              background:
                "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2.5 text-white">
              Let&apos;s Start a Conversation
            </h2>
            <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
              Whether you have a question, need a quote, or want to explore our services, our team is ready to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink
                href="/enquiry"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Get a Free Enquiry
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="md">
                Explore Services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState<ContactFormState>(initialState);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notify } = useNotify();

  const validate = (): boolean => {
    const newErrors: ContactErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      newErrors.name = "Please enter your full name (at least 3 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }
    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = "Please accept the privacy policy to continue.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);

    notify({
      type: "success",
      title: "Message Received",
      message: "Thank you for contacting RJ GROUPS. Our team will reach out to you shortly.",
      duration: 5000,
    });

    setFormData(initialState);
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Full Name *"
          name="name"
          value={formData.name}
          onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
          placeholder="Your full name"
          error={errors.name}
          required
        />
        <Input
          label="Email Address *"
          type="email"
          name="email"
          value={formData.email}
          onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
          placeholder="example@gmail.com"
          error={errors.email}
          required
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Mobile Number *"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
          placeholder="10-digit mobile number"
          maxLength={10}
          inputMode="numeric"
          error={errors.phone}
          required
        />
        <Select
          label="Service (Optional)"
          name="service"
          value={formData.service}
          onChange={(e) => setFormData((p) => ({ ...p, service: e.target.value }))}
          options={SERVICE_OPTIONS.filter((s) => s.value !== "").map((s) => ({
            value: s.value,
            label: s.label,
          }))}
          placeholder="Select a service"
        />
      </div>

      <Input
        label="Subject *"
        name="subject"
        value={formData.subject}
        onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
        placeholder="How can we assist you?"
        error={errors.subject}
        required
      />

      <Textarea
        label="Message *"
        name="message"
        value={formData.message}
        onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
        placeholder="Share your requirements or questions..."
        rows={4}
        error={errors.message}
        required
      />

      <Checkbox
        label="I agree to the Privacy Policy and consent to RJ GROUPS contacting me."
        name="privacyAccepted"
        checked={formData.privacyAccepted}
        onChange={(e) => setFormData((p) => ({ ...p, privacyAccepted: e.target.checked }))}
        error={errors.privacyAccepted}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 font-semibold py-3 px-5 rounded-xl transition-all duration-200 bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] hover:shadow-[0_12px_30px_-10px_rgba(212,175,55,0.55)] cursor-pointer disabled:opacity-60"
      >
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

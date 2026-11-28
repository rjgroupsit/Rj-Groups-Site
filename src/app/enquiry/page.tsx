"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Input, Textarea, Checkbox, CreatableSelect } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ArrowRight, Sparkles, Send, Shield, Users, Globe, Plane, Hotel, Car, Wallet, Briefcase, DollarSign, Code2 } from "lucide-react";

const services = [
  { value: "Recruitment", label: "Recruitment", icon: Users },
  { value: "Tourism", label: "Tourism", icon: Globe },
  { value: "Travel Booking", label: "Travel Booking", icon: Plane },
  { value: "Accommodation", label: "Accommodation", icon: Hotel },
  { value: "Vehicle Services", label: "Vehicle Services", icon: Car },
  { value: "Financial Services", label: "Financial Services", icon: Wallet },
  { value: "Foreign Currency Exchange", label: "Foreign Currency Exchange", icon: DollarSign },
  { value: "Send Money Abroad", label: "Send Money Abroad", icon: Send },
  { value: "Software Development", label: "Software Development", icon: Code2 },
  { value: "Other", label: "Other", icon: Briefcase },
];

const serviceOptions = [
  { value: "Software Development", label: "Software Development" },
  { value: "Recruitment", label: "Recruitment" },
  { value: "Tourism", label: "Tourism" },
  { value: "Travel Booking", label: "Travel Booking" },
  { value: "Accommodation", label: "Accommodation" },
  { value: "Vehicle Services", label: "Vehicle Services" },
  { value: "Financial Services", label: "Financial Services" },
  { value: "Other", label: "Other" },
];

const enquiryTypeOptions = [
  { value: "General Enquiry", label: "General Enquiry" },
  { value: "Service Enquiry", label: "Service Enquiry" },
  { value: "Pricing Enquiry", label: "Pricing Enquiry" },
  { value: "Project Enquiry", label: "Project Enquiry" },
  { value: "Partnership", label: "Partnership" },
  { value: "Support Request", label: "Support Request" },
  { value: "Other", label: "Other" },
];

const contactMethodOptions = [
  { value: "WhatsApp", label: "WhatsApp" },
  { value: "Phone Call", label: "Phone Call" },
  { value: "Email", label: "Email" },
  { value: "SMS", label: "SMS" },
  { value: "Other", label: "Other" },
];

const budgetOptions = [
  { value: "Below ₹5,000", label: "Below ₹5,000" },
  { value: "₹5,000 – ₹10,000", label: "₹5,000 – ₹10,000" },
  { value: "₹10,000 – ₹25,000", label: "₹10,000 – ₹25,000" },
  { value: "₹25,000 – ₹50,000", label: "₹25,000 – ₹50,000" },
  { value: "₹50,000 – ₹1,00,000", label: "₹50,000 – ₹1,00,000" },
  { value: "Above ₹1,00,000", label: "Above ₹1,00,000" },
  { value: "Not Decided", label: "Not Decided" },
  { value: "Other", label: "Other" },
];

export default function EnquiryPage() {
  const { notify } = useNotify();

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="enquiry-hero-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--gold)", width: "500px", height: "500px", top: "-100px", right: "-100px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--orange)", width: "400px", height: "400px", bottom: "-50px", left: "-50px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: "rgba(212, 175, 55, 0.15)",
                border: "1px solid rgba(212, 175, 55, 0.3)",
                color: "var(--gold)",
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <motion.span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500" />
              </motion.span>
              <span className="text-sm font-semibold">Free Enquiry</span>
            </motion.div>

            <motion.h1
              id="enquiry-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Get a Free
              <br />
              <span className="gradient-gold-text block">Enquiry</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Have questions about our services? Fill in the form below and our team will get back to you with personalized information and pricing.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="enquiry-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl mx-auto">
              <SectionTitle
                badge="Request Information"
                title="Enquiry Form"
                subtitle="Tell us what you're looking for and we'll provide detailed information and pricing."
                alignment="center"
                headingLevel={2}
              />
            </div>
          </motion.div>

          <EnquiryForm />
        </div>
      </section>

      {/* SERVICE QUICK LINKS */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="services-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Our Services"
              title="Enquire About Any Service"
              subtitle="Select a service below to go directly to its dedicated enquiry form, or use the general form above."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.value}
                className="relative card-hover group p-6 card-light-gold"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(212, 175, 55, 0.15)", color: "var(--gold)" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </motion.div>
                <motion.h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>{service.label}</motion.h3>
                <motion.a
                  href={`/enquiry?service=${encodeURIComponent(service.value)}`}
                  className="inline-flex items-center gap-2 text-sm font-medium transition-colors group"
                  style={{ color: "var(--gold)" }}
                >
                  Enquire Now
                  <motion.div
                    className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100"
                    style={{ background: "rgba(212, 175, 55, 0.2)", border: "1px solid rgba(212, 175, 55, 0.3)" }}
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight className="h-4 w-4" style={{ color: "var(--gold)" }} aria-hidden="true" />
                  </motion.div>
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="enquiry-cta-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--gold)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--orange)", width: "400px", height: "400px", bottom: "-100px", left: "-100px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="relative max-w-3xl mx-auto rounded-3xl p-8 lg:p-16 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(255, 215, 106, 0.1))",
              border: "1px solid rgba(212, 175, 55, 0.2)",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <motion.div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="orb-glow" style={{ background: "var(--gold)", width: "300px", height: "300px", top: "-100px", right: "-100px", opacity: 0.3 }} />
              <div className="orb-glow" style={{ background: "var(--orange)", width: "200px", height: "200px", bottom: "-50px", left: "-50px", opacity: 0.2 }} />
            </motion.div>

            <motion.h2 className="relative text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Need More Information?
            </motion.h2>

            <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Can&apos;t find what you&apos;re looking for? Contact our team directly for personalized assistance.
            </motion.p>

            <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <motion.a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  color: "#080808",
                  border: "none",
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Contact Us Directly
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </motion.a>
              <motion.a
                href="/services"
                className="inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300"
                style={{
                  background: "rgba(212, 175, 55, 0.1)",
                  border: "1px solid rgba(212, 175, 55, 0.2)",
                  color: "var(--gold)",
                }}
                whileHover={{ y: -2, background: "rgba(212, 175, 55, 0.2)" }}
                whileTap={{ scale: 0.98 }}
              >
                Explore All Services
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function EnquiryForm() {
  return (
    <motion.div
      className="mt-12 max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <form className="space-y-6 card-light-gold p-8 lg:p-10 rounded-3xl">
        <div className="grid sm:grid-cols-2 gap-6">
          <Input label="Full Name *" name="name" placeholder="Your name" required />
          <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
          <CreatableSelect
            label="Service *"
            name="service"
            options={serviceOptions}
            value={null}
            onChange={() => {}}
            required
            placeholder="Enter your required service"
          />
        </div>

        <CreatableSelect
          label="Enquiry Type *"
          name="enquiryType"
          options={enquiryTypeOptions}
          value={null}
          onChange={() => {}}
          required
          placeholder="Enter enquiry type"
        />

        <div className="grid sm:grid-cols-2 gap-6">
          <CreatableSelect
            label="Preferred Contact Method *"
            name="contactMethod"
            options={contactMethodOptions}
            value={null}
            onChange={() => {}}
            required
            placeholder="Enter preferred contact method"
          />
          <CreatableSelect
            label="Budget Range"
            name="budget"
            options={budgetOptions}
            value={null}
            onChange={() => {}}
            placeholder="Enter your budget range"
          />
        </div>

        <Textarea label="Message *" name="message" placeholder="Describe your requirements or questions..." rows={4} required />

        <Checkbox
          label="I agree to the Privacy Policy and Terms of Service"
          description="By submitting this form, you consent to us processing your personal data in accordance with our privacy policy."
          name="privacyAccepted"
          required
        />

        <motion.button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
            color: "#080808",
            border: "none",
          }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Submit Enquiry
          <Send className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      </form>
    </motion.div>
  );
}
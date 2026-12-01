"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Input, Textarea, Checkbox, CreatableSelect } from "@/components/ui/input";
import { ButtonLink } from "@/components/ui/button";
import { useNotify } from "@/components/ui/notification";
import {
  ArrowRight,
  Send,
  Users,
  Globe,
  Plane,
  Hotel,
  Car,
  Wallet,
  Briefcase,
  DollarSign,
  Code2,
} from "lucide-react";

const services = [
  { value: "Recruitment", label: "Recruitment & Careers", icon: Users },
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
  { value: "Recruitment", label: "Recruitment & Careers" },
  { value: "Tourism", label: "Tourism" },
  { value: "Travel Booking", label: "Travel Booking" },
  { value: "Accommodation", label: "Accommodation" },
  { value: "Vehicle Services", label: "Vehicle Services" },
  { value: "Financial Services", label: "Financial Services" },
  { value: "Foreign Currency Exchange", label: "Foreign Currency Exchange" },
  { value: "Send Money Abroad", label: "Send Money Abroad" },
  { value: "Other", label: "Other" },
];

const enquiryTypeOptions = [
  { value: "General Enquiry", label: "General Enquiry" },
  { value: "Service Enquiry", label: "Service Enquiry" },
  { value: "Pricing Enquiry", label: "Pricing / Quote Request" },
  { value: "Project Enquiry", label: "Project Enquiry" },
  { value: "Partnership", label: "Business Partnership" },
  { value: "Support Request", label: "Support Request" },
];

const contactMethodOptions = [
  { value: "WhatsApp", label: "WhatsApp" },
  { value: "Phone Call", label: "Phone Call" },
  { value: "Email", label: "Email" },
];

const budgetOptions = [
  { value: "Below ₹5,000", label: "Below ₹5,000" },
  { value: "₹5,000 – ₹10,000", label: "₹5,000 – ₹10,000" },
  { value: "₹10,000 – ₹25,000", label: "₹10,000 – ₹25,000" },
  { value: "₹25,000 – ₹50,000", label: "₹25,000 – ₹50,000" },
  { value: "₹50,000 – ₹1,00,000", label: "₹50,000 – ₹1,00,000" },
  { value: "Above ₹1,00,000", label: "Above ₹1,00,000" },
  { value: "Not Decided", label: "Not Decided" },
];

interface OptionType {
  value: string;
  label: string;
}

export default function EnquiryPage() {
  const [selectedService, setSelectedService] = useState<OptionType | null>(null);

  const handleQuickSelect = (serviceVal: string, serviceLabel: string) => {
    setSelectedService({ value: serviceVal, label: serviceLabel });
    const el = document.getElementById("enquiry-form-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-10 lg:pb-12"
        style={{ background: "var(--background)" }}
        aria-labelledby="enquiry-hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow orb-gold" style={{ opacity: 0.14 }} />
          <div className="orb-glow orb-gold-2" style={{ opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-4 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">Free Quote &amp; Enquiry</span>
            </div>

            <h1
              id="enquiry-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-white"
            >
              Get a Free <span className="gradient-gold-text">Enquiry</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              Share your requirements below and our team will prepare personalized guidance and
              transparent pricing for your chosen service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section
        id="enquiry-form-section"
        className="relative section-padding scroll-mt-20"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="enquiry-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <SectionTitle
              badge="Request Information"
              title="Enquiry Form"
              subtitle="Tell us what you are looking for and our specialists will get back to you promptly."
              alignment="center"
              headingLevel={2}
            />
          </div>

          <EnquiryFormBox
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </div>
      </section>

      {/* SERVICE QUICK LINKS */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby="services-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Quick Select"
            title="Enquire About Any Service"
            subtitle="Pick a service below to pre-fill the enquiry form above."
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
            {services.map((service) => (
              <button
                key={service.value}
                type="button"
                onClick={() => handleQuickSelect(service.value, service.label)}
                className="text-left p-4 rounded-2xl card-light-gold group cursor-pointer flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 icon-gold-wrapper">
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{service.label}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#f3d56f] mt-auto pt-2">
                  Select
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="enquiry-cta-heading"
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
              Need Direct Assistance?
            </h2>
            <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
              Can&apos;t find what you&apos;re looking for? Reach out to our team directly for personalized support.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink
                href="/contact"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Contact Us Directly
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="md">
                Explore All Services
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function EnquiryFormBox({
  selectedService,
  onServiceChange,
}: {
  selectedService: OptionType | null;
  onServiceChange: (val: OptionType | null) => void;
}) {
  const { notify } = useNotify();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<OptionType | null>(null);
  const [contactMethod, setContactMethod] = useState<OptionType | null>(null);
  const [budget, setBudget] = useState<OptionType | null>(null);
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedService) {
      notify({
        type: "warning",
        title: "Service Required",
        message: "Please select or enter a service for your enquiry.",
      });
      return;
    }
    if (!privacyAccepted) {
      notify({
        type: "warning",
        title: "Consent Required",
        message: "Please accept the Privacy Policy before submitting.",
      });
      return;
    }
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);

    notify({
      type: "success",
      title: "Enquiry Submitted",
      message: `Thank you ${name}! Your ${selectedService.label} enquiry has been received.`,
      duration: 5000,
    });

    setName("");
    setEmail("");
    setPhone("");
    onServiceChange(null);
    setEnquiryType(null);
    setContactMethod(null);
    setBudget(null);
    setMessage("");
    setPrivacyAccepted(false);
  };

  return (
    <div className="mt-8 max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4 card-gold-gradient p-6 sm:p-8 rounded-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Full Name *"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
          <Input
            label="Email Address *"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            required
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input
            label="Mobile Number *"
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            maxLength={10}
            inputMode="numeric"
            required
          />
          <CreatableSelect
            label="Service *"
            name="service"
            options={serviceOptions}
            value={selectedService}
            onChange={onServiceChange}
            required
            placeholder="Select or type a service"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <CreatableSelect
            label="Enquiry Type *"
            name="enquiryType"
            options={enquiryTypeOptions}
            value={enquiryType}
            onChange={setEnquiryType}
            required
            placeholder="Select type"
          />
          <CreatableSelect
            label="Preferred Contact *"
            name="contactMethod"
            options={contactMethodOptions}
            value={contactMethod}
            onChange={setContactMethod}
            required
            placeholder="Select method"
          />
          <CreatableSelect
            label="Budget Range"
            name="budget"
            options={budgetOptions}
            value={budget}
            onChange={setBudget}
            placeholder="Select budget"
          />
        </div>

        <Textarea
          label="Message *"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your requirements or questions..."
          rows={4}
          required
        />

        <Checkbox
          label="I agree to the Privacy Policy and Terms of Service"
          description="By submitting this form, you consent to us processing your enquiry."
          name="privacyAccepted"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          required
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 font-semibold py-3 px-5 rounded-xl transition-all duration-200 bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] hover:shadow-[0_12px_30px_-10px_rgba(212,175,55,0.55)] cursor-pointer disabled:opacity-60"
        >
          <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

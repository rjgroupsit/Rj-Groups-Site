"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FileText,
  Shield,
  Globe,
  Scale,
  Database,
  Mail,
  Phone,
  Sparkles,
  ChevronDown,
  ChevronRight,
  X,
  Menu,
  Gavel,
  Lock,
  Users,
  CreditCard,
  AlertTriangle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";

export default function TermsAndConditionsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("introduction");
  const [scrollPosition, setScrollPosition] = useState(0);

  const sections = [
    { id: "introduction", label: "1. Introduction" },
    { id: "acceptance", label: "2. Acceptance of Terms" },
    { id: "website-usage", label: "3. Website Usage" },
    { id: "services", label: "4. Services & Bookings" },
    { id: "payments", label: "5. Payments & Refunds" },
    { id: "intellectual-property", label: "6. Intellectual Property" },
    { id: "user-content", label: "7. User Content" },
    { id: "disclaimers", label: "8. Disclaimers" },
    { id: "limitation-liability", label: "9. Limitation of Liability" },
    { id: "indemnification", label: "10. Indemnification" },
    { id: "termination", label: "11. Termination" },
    { id: "governing-law", label: "12. Governing Law" },
    { id: "changes", label: "13. Changes to Terms" },
    { id: "contact", label: "14. Contact Us" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
      const fromTop = window.scrollY + 120;

      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (fromTop >= offsetTop && fromTop < offsetTop + offsetHeight) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Floating Mobile Toggle */}
      <button
        type="button"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        aria-expanded={isSidebarOpen}
        className="fixed top-4 left-4 z-50 lg:hidden p-3 rounded-xl glass-strong shadow-lg"
        style={{ borderColor: "rgba(212, 175, 55, 0.3)" }}
      >
        {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <motion.div
          className="fixed inset-0 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSidebarOpen(false)}
          style={{ background: "rgba(0, 0, 0, 0.5)" }}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        className="fixed top-0 left-0 z-50 h-full w-80 lg:hidden"
        initial={{ x: -320 }}
        animate={{ x: isSidebarOpen ? 0 : -320 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        style={{
          background: "var(--card-bg)",
          borderRight: "1px solid var(--border)",
          overflowY: "auto",
        }}
      >
        <div className="p-6 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-xl font-bold text-white">Terms & Conditions</h2>
          <p className="text-sm mt-1 text-gray-400">Navigate sections</p>
        </div>
        <nav className="p-4 space-y-1" aria-label="Terms and conditions sections">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === section.id
                  ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-500/30"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
              style={{
                color: activeSection === section.id ? "var(--gold)" : "var(--text-secondary)",
                background: activeSection === section.id
                  ? "rgba(212, 175, 55, 0.1)"
                  : "transparent",
                borderColor: activeSection === section.id
                  ? "rgba(212, 175, 55, 0.3)"
                  : "transparent",
              }}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <div className="lg:pl-80 min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] lg:min-h-[40vh] flex items-center overflow-hidden" style={{ background: "var(--background)" }}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <motion.div
              className="orb-glow"
              style={{
                background: "var(--gold)",
                width: "400px",
                height: "400px",
                top: "-100px",
                right: "-100px",
                opacity: 0.15,
              }}
              animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 grid-pattern-fine" />
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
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
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <Gavel className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-medium">Legal Document</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
                Terms & Conditions
                <br />
                <span className="gradient-gold-text">Your Agreement with Us</span>
              </h1>

              <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Please read these terms carefully before using our website and services. By accessing our website, you agree to be bound by these terms.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm" style={{ color: "var(--text-muted)" }}>
                <span className="flex items-center gap-1.5">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Last updated: November 2024
                </span>
                <span className="flex items-center gap-1.5">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  Version 1.0
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Terms Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-[280px_1fr] gap-12 lg:gap-16">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
              <nav className="space-y-1" aria-label="Terms and conditions sections">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeSection === section.id
                        ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-500/30"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                    style={{
                      color: activeSection === section.id ? "var(--gold)" : "var(--text-secondary)",
                      background: activeSection === section.id
                        ? "rgba(212, 175, 55, 0.1)"
                        : "transparent",
                      borderColor: activeSection === section.id
                        ? "rgba(212, 175, 55, 0.3)"
                        : "transparent",
                    }}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Content Area */}
            <div className="space-y-12">
              {/* 1. INTRODUCTION */}
              <section id="introduction" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>1. Introduction</h2>
                </div>
                <p>
                  Welcome to RJ GROUPS. These Terms & Conditions ("Terms") govern your access to and use of the website <code>rj-groups.com</code> (the "Website") and any services provided by RJ GROUPS ("we," "our," or "us"). By accessing or using the Website, you acknowledge that you have read, understood, and agree to be bound by these Terms.
                </p>
                <p className="mt-4">
                  If you do not agree with any part of these Terms, you must not access or use the Website. We reserve the right to modify these Terms at any time. Your continued use of the Website after any changes constitutes acceptance of the revised Terms.
                </p>
              </section>

              {/* 2. ACCEPTANCE OF TERMS */}
              <section id="acceptance" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Shield className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>2. Acceptance of Terms</h2>
                </div>
                <p>By accessing or using the Website, you confirm that:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>You are at least 18 years of age or have the legal capacity to enter into a binding agreement</li>
                  <li>You have read, understood, and agree to comply with these Terms</li>
                  <li>You will use the Website only for lawful purposes and in accordance with these Terms</li>
                  <li>You will not use the Website in any way that could damage, disable, overburden, or impair the Website</li>
                </ul>
                <p className="mt-4">
                  If you are accessing the Website on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.
                </p>
              </section>

              {/* 3. WEBSITE USAGE */}
              <section id="website-usage" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>3. Website Usage</h2>
                </div>
                <p>We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Website for personal, non-commercial purposes, subject to these Terms.</p>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>3.1 Permitted Uses</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Browsing information about our services</li>
                  <li>Submitting enquiries and service requests</li>
                  <li>Accessing publicly available content</li>
                  <li>Contacting us for business inquiries</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>3.2 Prohibited Uses</h3>
                <p>You agree not to:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Transmit viruses, malware, or harmful code</li>
                  <li>Attempt unauthorized access to our systems</li>
                  <li>Scrape, crawl, or extract data without permission</li>
                  <li>Interfere with other users&apos; enjoyment of the Website</li>
                  <li>Use the Website for fraudulent or misleading purposes</li>
                </ul>
              </section>

              {/* 4. SERVICES & BOOKINGS */}
              <section id="services" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>4. Services & Bookings</h2>
                </div>
                <p>RJ GROUPS offers a range of services including recruitment, tourism, travel booking, accommodation, vehicle solutions, and financial services.</p>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>4.1 Service Descriptions</h3>
                <p>Detailed descriptions, pricing, and terms for each service are available on the respective service pages. We make reasonable efforts to ensure accuracy but do not warrant that descriptions are error-free.</p>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>4.2 Bookings & Reservations</h3>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Bookings are subject to availability and confirmation</li>
                  <li>Prices may change without notice before confirmation</li>
                  <li>Third-party provider terms may apply</li>
                  <li>You are responsible for providing accurate information</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>4.3 Cancellations & Modifications</h3>
                <p>Cancellation and modification policies vary by service and provider. Please refer to the specific service terms or your booking confirmation for details.</p>
              </section>

              {/* 5. PAYMENTS & REFUNDS */}
              <section id="payments" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <CreditCard className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>5. Payments & Refunds</h2>
                </div>
                <p>Payment terms vary by service. By making a payment, you authorize us to charge the agreed amount to your payment method.</p>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>5.1 Payment Processing</h3>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Payments are processed through secure third-party providers</li>
                  <li>We do not store full credit card details on our servers</li>
                  <li>You are responsible for all charges incurred</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>5.2 Refund Policy</h3>
                <p>Refunds are subject to the specific service provider&apos;s policy and applicable law. Generally:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Refund requests must be made within the specified timeframe</li>
                  <li>Processing fees may be deducted</li>
                  <li>Refunds are issued to the original payment method</li>
                  <li>Non-refundable fees are clearly disclosed at booking</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>5.3 Disputes</h3>
                <p>Billing disputes should be raised promptly. We will investigate and respond within a reasonable timeframe.</p>
              </section>

              {/* 6. INTELLECTUAL PROPERTY */}
              <section id="intellectual-property" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>6. Intellectual Property</h2>
                </div>
                <p>All content on the Website, including text, graphics, logos, images, software, and trademarks, is the property of RJ GROUPS or its licensors and is protected by copyright, trademark, and other intellectual property laws.</p>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>6.1 License Grant</h3>
                <p>We grant you a limited license to access and use the Website for personal, non-commercial purposes. You may not:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Reproduce, distribute, or modify content without permission</li>
                  <li>Remove copyright or proprietary notices</li>
                  <li>Use our trademarks or branding without written consent</li>
                  <li>Create derivative works based on our content</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>6.2 User Submissions</h3>
                <p>By submitting content (inquiries, reviews, feedback), you grant us a worldwide, royalty-free, perpetual license to use, reproduce, and display such content in connection with our services.</p>
              </section>

              {/* 7. USER CONTENT */}
              <section id="user-content" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>7. User Content</h2>
                </div>
                <p>You are solely responsible for any content you submit through the Website. You represent and warrant that:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>You own or have rights to the content</li>
                  <li>Content does not violate any laws or third-party rights</li>
                  <li>Content is not defamatory, obscene, or offensive</li>
                  <li>Content does not contain viruses or harmful code</li>
                </ul>
                <p className="mt-4">
                  We reserve the right to remove any content that violates these Terms or is otherwise objectionable.
                </p>
              </section>

              {/* 8. DISCLAIMERS */}
              <section id="disclaimers" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>8. Disclaimers</h2>
                </div>
                <p>The Website and services are provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Warranties of merchantability or fitness for a particular purpose</li>
                  <li>Warranties of non-infringement</li>
                  <li>Warranties that the Website will be uninterrupted or error-free</li>
                  <li>Warranties regarding accuracy, reliability, or completeness of content</li>
                </ul>
                <p className="mt-4">
                  We do not endorse or guarantee any third-party services, products, or content linked from the Website.
                </p>
              </section>

              {/* 9. LIMITATION OF LIABILITY */}
              <section id="limitation-liability" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Scale className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>9. Limitation of Liability</h2>
                </div>
                <p>To the maximum extent permitted by law, RJ GROUPS and its affiliates, officers, employees, and agents shall not be liable for:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Indirect, incidental, special, or consequential damages</li>
                  <li>Loss of profits, revenue, data, or business opportunities</li>
                  <li>Service interruptions or data loss</li>
                  <li>Third-party actions or content</li>
                  <li>Any damages exceeding the amount paid for the relevant service</li>
                </ul>
                <p className="mt-4">
                  Some jurisdictions do not allow the exclusion of certain warranties or limitation of liability, so the above may not apply to you.
                </p>
              </section>

              {/* 10. INDEMNIFICATION */}
              <section id="indemnification" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Shield className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>10. Indemnification</h2>
                </div>
                <p>You agree to indemnify, defend, and hold harmless RJ GROUPS and its affiliates from any claims, damages, losses, liabilities, and expenses (including reasonable attorneys&apos; fees) arising out of or related to:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Your use of the Website or services</li>
                  <li>Your violation of these Terms</li>
                  <li>Your user content</li>
                  <li>Your violation of any third-party rights</li>
                </ul>
              </section>

              {/* 11. TERMINATION */}
              <section id="termination" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <X className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>11. Termination</h2>
                </div>
                <p>We may terminate or suspend your access to the Website immediately, without prior notice, for any reason, including breach of these Terms.</p>
                <p className="mt-4">
                  Upon termination, your right to use the Website ceases immediately. Provisions that should survive termination (intellectual property, disclaimers, limitation of liability, indemnification) shall survive.
                </p>
              </section>

              {/* 12. GOVERNING LAW */}
              <section id="governing-law" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Gavel className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>12. Governing Law</h2>
                </div>
                <p>These Terms shall be governed by and construed in accordance with the laws of the jurisdiction where RJ GROUPS is established, without regard to conflict of law principles.</p>
                <p className="mt-4">
                  Any disputes arising under these Terms shall be resolved exclusively in the courts of that jurisdiction.
                </p>
              </section>

              {/* 13. CHANGES TO TERMS */}
              <section id="changes" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>13. Changes to Terms</h2>
                </div>
                <p>We may modify these Terms at any time. Material changes will be communicated via the Website or email. Your continued use after changes constitutes acceptance.</p>
                <p className="mt-4">
                  We encourage you to review these Terms periodically. The "Last updated" date at the top indicates the most recent revision.
                </p>
              </section>

              {/* 14. CONTACT US */}
              <section id="contact" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>14. Contact Us</h2>
                </div>
                <p>If you have any questions about these Terms, please contact us:</p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    <p className="font-medium" style={{ color: "var(--text-primary)" }}>Email</p>
                    <a href="mailto:legal@rj-groups.com" className="mt-1 block text-blue-400 hover:text-blue-300 transition-colors" style={{ color: "var(--gold)" }}>
                      legal@rj-groups.com
                    </a>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    <p className="font-medium" style={{ color: "var(--text-primary)" }}>Address</p>
                    <address className="mt-1 not-italic text-sm" style={{ color: "var(--text-secondary)" }}>
                      RJ GROUPS, 123 Business Park, Suite 400<br />
                      City, State 12345, Country
                    </address>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>

        {/* Footer CTA */}
        <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8" style={{ background: "var(--secondary-bg)", borderTop: "1px solid var(--border)" }}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              Have Questions About Our Terms?
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Our legal team is here to help clarify any part of these terms and conditions.
            </p>
            <Link href="/enquiry" className="inline-flex items-center justify-center gap-2 font-medium px-8 py-4 text-base rounded-xl transition-all duration-300" style={{ background: "linear-gradient(135deg, var(--gold), var(--gold-light))", color: "#080808" }}>
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FileText as FileTextIcon,
  Shield as ShieldIcon,
  Users as UsersIcon,
  Globe as GlobeIcon,
  Lock as LockIcon,
  Scale as ScaleIcon,
  Database as DatabaseIcon,
  Mail as MailIcon,
  Phone as PhoneIcon,
  Sparkles as SparklesIcon,
  ChevronDown,
  ChevronRight,
  X,
  Menu,
} from "lucide-react";
import { useState, useEffect } from "react";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";

export default function PrivacyPolicyPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("introduction");
  const [scrollPosition, setScrollPosition] = useState(0);

  const sections = [
    { id: "introduction", label: "1. Introduction" },
    { id: "information-collected", label: "2. Information We Collect" },
    { id: "how-we-use", label: "3. How We Use Your Information" },
    { id: "sharing", label: "4. Sharing Your Information" },
    { id: "data-security", label: "5. Data Security" },
    { id: "your-rights", label: "6. Your Rights" },
    { id: "cookies", label: "7. Cookies & Tracking" },
    { id: "retention", label: "8. Data Retention" },
    { id: "children", label: "9. Children&apos;s Privacy" },
    { id: "changes", label: "10. Changes to This Policy" },
    { id: "contact", label: "11. Contact Us" },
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
          <h2 className="text-xl font-bold text-white">Privacy Policy</h2>
          <p className="text-sm mt-1 text-gray-400">Navigate sections</p>
        </div>
        <nav className="p-4 space-y-1" aria-label="Privacy policy sections">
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
                <ShieldIcon className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-medium">Legal Document</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
                Privacy Policy
                <br />
                <span className="gradient-gold-text">Your Data, Protected</span>
              </h1>

              <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                We are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm" style={{ color: "var(--text-muted)" }}>
                <span className="flex items-center gap-1.5">
                  <FileTextIcon className="h-4 w-4" aria-hidden="true" />
                  Last updated: November 2024
                </span>
                <span className="flex items-center gap-1.5">
                  <ScaleIcon className="h-4 w-4" aria-hidden="true" />
                  Version 1.0
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Policy Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-[280px_1fr] gap-12 lg:gap-16">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
              <nav className="space-y-1" aria-label="Privacy policy sections">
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
                    <FileTextIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>1. Introduction</h2>
                </div>
                <p>
                  RJ GROUPS ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <code>rj-groups.com</code> (the "Website") or use our services. Please read this policy carefully to understand our practices regarding your personal data.
                </p>
                <p className="mt-4">
                  By using our Website or services, you agree to the collection and use of information in accordance with this policy. If you do not agree with the terms of this Privacy Policy, please do not access the Website or use our services.
                </p>
              </section>

              {/* 2. INFORMATION WE COLLECT */}
              <section id="information-collected" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <ShieldIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>2. Information We Collect</h2>
                </div>
                <p>We collect information that you provide directly to us, as well as information collected automatically when you use our Website.</p>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>2.1 Personal Information You Provide</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Name, email address, phone number, and other contact details</li>
                  <li>Service preferences and requirements</li>
                  <li>Communication preferences</li>
                  <li>Payment and billing information (for paid services)</li>
                  <li>Content you submit through forms, inquiries, or applications</li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4" style={{ color: "#171717" }}>2.2 Information Collected Automatically</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>IP address, browser type, operating system</li>
                  <li>Pages visited, time spent, referring URLs</li>
                  <li>Device identifiers and geolocation data</li>
                  <li>Usage patterns and interaction data</li>
                </ul>
              </section>

              {/* 3. HOW WE USE YOUR INFORMATION */}
              <section id="how-we-use" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <UsersIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>3. How We Use Your Information</h2>
                </div>
                <p>We use the information we collect for the following purposes:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>To provide, maintain, and improve our services</li>
                  <li>To process and fulfill your service requests and inquiries</li>
                  <li>To communicate with you about your account, services, and updates</li>
                  <li>To send promotional communications (with your consent)</li>
                  <li>To personalize your experience on our Website</li>
                  <li>To detect, prevent, and address technical issues and fraud</li>
                  <li>To comply with legal obligations and enforce our terms</li>
                  <li>To analyze usage trends and improve our offerings</li>
                </ul>
              </section>

              {/* 4. SHARING YOUR INFORMATION */}
              <section id="sharing" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <GlobeIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>4. Sharing Your Information</h2>
                </div>
                <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li><strong>Service Providers:</strong> Third-party vendors who perform services on our behalf (payment processing, email delivery, analytics)</li>
                  <li><strong>Business Partners:</strong> When you request services that involve our partners (travel booking, accommodation, etc.)</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental regulation</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
                </ul>
              </section>

              {/* 5. DATA SECURITY */}
              <section id="data-security" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <LockIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>5. Data Security</h2>
                </div>
                <p>We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Encryption of data in transit (TLS 1.2+) and at rest</li>
                  <li>Access controls and authentication mechanisms</li>
                  <li>Regular security assessments and vulnerability testing</li>
                  <li>Employee training on data protection practices</li>
                  <li>Incident response procedures for data breaches</li>
                </ul>
                <p className="mt-4">
                  However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
                </p>
              </section>

              {/* 6. YOUR RIGHTS */}
              <section id="your-rights" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <ScaleIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>6. Your Rights</h2>
                </div>
                <p>Depending on your jurisdiction, you may have the following rights regarding your personal information:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li><strong>Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Rectification:</strong> Correct inaccurate or incomplete data</li>
                  <li><strong>Erasure:</strong> Request deletion of your personal data</li>
                  <li><strong>Restriction:</strong> Limit processing of your data</li>
                  <li><strong>Portability:</strong> Receive your data in a structured format</li>
                  <li><strong>Objection:</strong> Object to processing for direct marketing</li>
                  <li><strong>Withdraw Consent:</strong> Withdraw consent at any time</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us using the information in Section 11. We will respond within the timeframes required by applicable law.
                </p>
              </section>

              {/* 7. COOKIES & TRACKING */}
              <section id="cookies" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <DatabaseIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>7. Cookies & Tracking Technologies</h2>
                </div>
                <p>Our Website uses cookies and similar tracking technologies to enhance your experience. These include:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand usage patterns</li>
                  <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                  <li><strong>Marketing Cookies:</strong> Deliver relevant advertisements</li>
                </ul>
                <p className="mt-4">
                  You can manage cookie preferences through your browser settings. Disabling certain cookies may affect website functionality.
                </p>
              </section>

              {/* 8. DATA RETENTION */}
              <section id="retention" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <DatabaseIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>8. Data Retention</h2>
                </div>
                <p>We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy, including:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>As long as your account is active or as needed to provide services</li>
                  <li>To comply with legal obligations (typically 7 years for financial records)</li>
                  <li>To resolve disputes and enforce agreements</li>
                  <li>Analytics data: aggregated/anonymized after 26 months</li>
                </ul>
              </section>

              {/* 9. CHILDREN'S PRIVACY */}
              <section id="children" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <UsersIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>9. Children&apos;s Privacy</h2>
                </div>
                <p>Our services are not directed to children under 13 (or 16 in some jurisdictions). We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately, and we will take steps to delete such information.</p>
              </section>

              {/* 10. CHANGES TO THIS POLICY */}
              <section id="changes" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <FileTextIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>10. Changes to This Policy</h2>
                </div>
                <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page with an updated "Last updated" date. For significant changes, we may provide additional notice (email notification or prominent notice on the Website).</p>
                <p className="mt-4">
                  Your continued use of the Website or services after changes constitutes acceptance of the revised policy.
                </p>
              </section>

              {/* 11. CONTACT US */}
              <section id="contact" className="prose prose-invert max-w-none" style={{ color: "#525252", lineHeight: 1.8 }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D77A)", color: "#111111" }}>
                    <MailIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold" style={{ color: "#171717" }}>11. Contact Us</h2>
                </div>
                <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    <p className="font-medium" style={{ color: "var(--text-primary)" }}>Email</p>
                    <a href="mailto:privacy@rj-groups.com" className="mt-1 block text-blue-400 hover:text-blue-300 transition-colors" style={{ color: "var(--gold)" }}>
                      privacy@rj-groups.com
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
              Have Questions About Your Data?
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Our team is here to help you understand your rights and how we protect your information.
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
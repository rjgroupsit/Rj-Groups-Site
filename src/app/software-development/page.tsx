"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Code2, Calendar, Users, MapPin, ChevronRight, ArrowRight, Sparkles, Shield, Laptop, Monitor } from "lucide-react";

const serviceTypes = [
  { value: "Web Development", label: "Web Development" },
  { value: "Mobile App Development", label: "Mobile App Development" },
  { value: "Custom Software", label: "Custom Software" },
  { value: "E-commerce Development", label: "E-commerce Development" },
  { value: "Software Maintenance", label: "Software Maintenance" },
  { value: "Other", label: "Other Software Service" },
];

export default function SoftwareDevelopmentPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="software-hero-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-100px", right: "-100px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-50px", left: "-50px", opacity: 0.1 }} />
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
              <span className="text-sm font-semibold">Software Development</span>
            </motion.div>

            <motion.h1
              id="software-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Software
              <br />
              <span className="gradient-text-orange block">Development</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Custom software development solutions for businesses of all sizes. Web applications, mobile apps, and enterprise software tailored to your unique requirements.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="software-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl mx-auto">
              <SectionTitle
                badge="Software Solutions"
                title="Software Development Enquiry"
                subtitle="Share your development requirements and our team will assist you with custom software solutions."
                alignment="center"
                headingLevel={2}
              />
            </div>
          </motion.div>

          <div className="max-w-2xl mx-auto mt-12">
            <form className="space-y-6 card-light-gold p-8 lg:p-10 rounded-3xl">
              <div className="grid sm:grid-cols-2 gap-6">
                <label className="label-light block text-sm font-medium mb-2">Full Name *</label>
                <input type="text" name="name" placeholder="Enter your name" required className="w-full px-4 py-3 rounded-xl input-light" />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <label className="label-light block text-sm font-medium mb-2">Email Address *</label>
                <input type="email" name="email" placeholder="example@gmail.com" required className="w-full px-4 py-3 rounded-xl input-light" />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <label className="label-light block text-sm font-medium mb-2">Mobile Number *</label>
                <input type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required className="w-full px-4 py-3 rounded-xl input-light" />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <label className="label-light block text-sm font-medium mb-2">Service Type *</label>
                <select name="serviceType" required className="w-full px-4 py-3 rounded-xl input-light">
                  <option value="">Select service</option>
                  {serviceTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <label className="label-light block text-sm font-medium mb-2">Company Name</label>
                <input type="text" name="company" placeholder="Your company name" className="w-full px-4 py-3 rounded-xl input-light" />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <label className="label-light block text-sm font-medium mb-2">Budget (Optional)</label>
                <input type="text" name="budget" placeholder="e.g., ₹50,000" className="w-full px-4 py-3 rounded-xl input-light" />
              </div>

              <div>
                <label className="label-light block text-sm font-medium mb-2">Requirements & Details *</label>
                <textarea name="requirements" placeholder="Describe your software development needs..." rows={4} required className="w-full px-4 py-3 rounded-xl input-light" />
              </div>

              <motion.button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))",
                  color: "#fff",
                  border: "none",
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Submit Enquiry
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </form>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="software-services-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "400px", height: "400px", top: "10%", left: "-100px", opacity: 0.08 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Our Expertise"
              title="Software Development Services Offered"
              subtitle="We provide custom software development and IT solutions for your business."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {[
              { icon: Monitor, title: "Web Development", description: "Responsive websites and web applications." },
              { icon: Laptop, title: "Mobile App Development", description: "iOS and Android mobile applications." },
              { icon: Shield, title: "Custom Software", description: "Tailored enterprise software solutions." },
              { icon: Sparkles, title: "E-commerce Development", description: "Online stores and payment integration." },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="relative card-hover group p-6 card-light-gold"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </motion.div>
                <motion.h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>{item.title}</motion.h3>
                <motion.p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.description}</motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="software-cta-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-100px", left: "-100px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="relative max-w-3xl mx-auto rounded-3xl p-8 lg:p-16 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255, 106, 0, 0.15), rgba(255, 140, 50, 0.1))",
              border: "1px solid rgba(255, 106, 0, 0.2)",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <motion.div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "300px", height: "300px", top: "-100px", right: "-100px", opacity: 0.3 }} />
              <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "200px", height: "200px", bottom: "-50px", left: "-50px", opacity: 0.2 }} />
            </motion.div>

            <motion.h2 className="relative text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Need Software Development?
            </motion.h2>

            <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Custom web and mobile application development for your business. Connect with our experts today.
            </motion.p>

            <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                Contact Us
              </ButtonLink>
              <ButtonLink href="/enquiry" variant="outline" size="lg">
                Get a Quote
              </ButtonLink>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

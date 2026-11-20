"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Input, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, Sparkles, Send, Clock } from "lucide-react";

export default function ContactPage() {
  const { notify } = useNotify();

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="contact-hero-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--gold)", width: "500px", height: "500px", top: "-100px", right: "-100px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--orange)", width: "400px", height: "400px", bottom: "-50px", left: "-50px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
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
                <span className="text-sm font-semibold">Get In Touch</span>
              </motion.div>

              <motion.h1
                id="contact-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
                style={{ color: "var(--text-primary)" }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Contact
                <br />
                <span className="gradient-gold-text block">Us</span>
              </motion.h1>

              <motion.p
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Have questions or need assistance? Our team is ready to help. Reach out through any of the channels below or fill in the form.
              </motion.p>

              {/* QUICK CONTACT */}
              <motion.div className="mt-8 space-y-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <ContactItem icon={Mail} title="Email Us" value="info@rj-groups.com" href="mailto:info@rj-groups.com" color="var(--gold)" />
                <ContactItem icon={Phone} title="Call Us" value="+91 00000 00000" href="tel:+910000000000" color="var(--gold)" />
                <ContactItem icon={MapPin} title="Visit Us" value="Contact for office location" color="var(--text-muted)" />
                <ContactItem icon={MessageSquare} title="WhatsApp" value="Chat with us" href="https://wa.me" target="_blank" rel="noopener noreferrer" color="#25D366" />
              </motion.div>
            </motion.div>

            {/* CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="relative p-8 rounded-3xl glass-strong"
                style={{ border: "1px solid rgba(212, 175, 55, 0.2)", background: "rgba(28, 28, 28, 0.9)" }}
              >
                <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  <motion.div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: "rgba(212, 175, 55, 0.15)", color: "var(--gold)" }}>
                    <MessageSquare className="h-7 w-7" aria-hidden="true" />
                  </motion.div>
                  <motion.h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Send a Message</motion.h2>
                  <motion.p className="mt-2" style={{ color: "var(--text-secondary)" }}>Fill in the form and we&apos;ll get back to you within 24 hours.</motion.p>
                </motion.div>

                <ContactForm />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* OFFICE HOURS */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="hours-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Availability"
              title="Office Hours"
              subtitle="Our team is available during the following hours to assist you."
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
              { days: "Monday – Saturday", hours: "09:00 AM – 06:00 PM", icon: Clock },
              { days: "Sunday", hours: "Closed", icon: Clock },
              { days: "Emergency", hours: "24/7 WhatsApp Support", icon: MessageSquare },
            ].map((item, index) => (
              <motion.div
                key={item.days}
                className="relative card-hover group p-6 text-center"
                style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(212, 175, 55, 0.15)", color: "var(--gold)" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon className="h-7 w-7" aria-hidden="true" />
                </motion.div>
                <motion.h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>{item.days}</motion.h3>
                <motion.p className="text-sm" style={{ color: "var(--text-secondary)" }}>{item.hours}</motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="contact-cta-heading">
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
              Let&apos;s Start a Conversation
            </motion.h2>

            <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Whether you have a question, need a quote, or want to explore our services, we&apos;re here to help.
            </motion.p>

            <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <motion.a
                href="/enquiry"
                className="inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  color: "#080808",
                  border: "none",
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Get a Free Enquiry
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
                Explore Services
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function ContactItem({ icon: Icon, title, value, href, target, rel, color }: { icon: React.ComponentType<{ className?: string }>; title: string; value: string; href?: string; target?: string; rel?: string; color: string }) {
  return (
    <motion.div className="flex items-center gap-4 p-4 rounded-xl glass-strong group transition-all duration-300" style={{ border: "1px solid var(--border)" }} whileHover={{ x: 4 }}>
      <motion.div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `rgba(212, 175, 55, 0.15)`, color }} whileHover={{ scale: 1.1, rotate: 5 }} transition={{ duration: 0.3 }}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </motion.div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{title}</p>
        {href ? (
          <motion.a href={href} target={target} rel={rel} className="text-sm transition-colors group" style={{ color }}>
            {value}
            <motion.span className="ml-1 inline-block opacity-0 group-hover:opacity-100">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          </motion.a>
        ) : (
          <motion.p className="text-sm" style={{ color: "var(--text-muted)" }}>{value}</motion.p>
        )}
      </div>
    </motion.div>
  );
}

function ContactForm() {
  return (
    <form className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Input label="Full Name *" name="name" placeholder="Your name" required />
        <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
        <Input label="Subject *" name="subject" placeholder="Enter your subject" required />
      </div>

      <Input label="Service (Optional)" name="service" placeholder="Which service are you enquiring about?" />

      <Textarea label="Message *" name="message" placeholder="How can we help you?" rows={4} required />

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
        Send Message
        <Send className="h-5 w-5" aria-hidden="true" />
      </motion.button>
    </form>
  );
}
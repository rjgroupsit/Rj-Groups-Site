"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight, MessageSquare, Shield, MapPin } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  rating: number;
  initials: string;
  location: string;
  sample?: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Arun Kumar",
    role: "Travel Customer",
    message: "RJ GROUPS made our family vacation planning very easy. The service was professional, and the entire experience was smooth and comfortable.",
    rating: 5,
    initials: "AK",
    location: "Coimbatore",
    sample: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Tourism Customer",
    message: "Excellent support and friendly service. The team helped us plan a wonderful trip and provided useful guidance throughout our journey.",
    rating: 5,
    initials: "PS",
    location: "Chennai",
    sample: true,
  },
  {
    id: 3,
    name: "Vijay Raj",
    role: "Vehicle Service Customer",
    message: "The booking process was simple and convenient. I appreciate the professional communication and customer support.",
    rating: 4,
    initials: "VR",
    location: "Bangalore",
    sample: true,
  },
  {
    id: 4,
    name: "Divya R",
    role: "Accommodation Customer",
    message: "The accommodation assistance was helpful. The team understood our requirements and made the planning process easier.",
    rating: 5,
    initials: "DR",
    location: "Madurai",
    sample: true,
  },
  {
    id: 5,
    name: "Karthik S",
    role: "Travel Customer",
    message: "A convenient platform for exploring different services. The team was responsive and helpful when we needed assistance.",
    rating: 5,
    initials: "KS",
    location: "Tiruppur",
    sample: true,
  },
  {
    id: 6,
    name: "Meena Devi",
    role: "Customer",
    message: "Good customer service and a smooth experience. I would recommend contacting the team for assistance with travel planning.",
    rating: 4,
    initials: "MD",
    location: "Salem",
    sample: true,
  },
];

const validateTestimonial = (testimonial: Testimonial): boolean => {
  return (
    Number.isInteger(testimonial.id) &&
    testimonial.id > 0 &&
    testimonial.name.trim().length >= 2 &&
    testimonial.role.trim().length >= 2 &&
    testimonial.message.trim().length >= 10 &&
    Number.isInteger(testimonial.rating) &&
    testimonial.rating >= 1 &&
    testimonial.rating <= 5 &&
    /^[A-Z]{1,3}$/.test(testimonial.initials) &&
    testimonial.location.trim().length >= 2
  );
};

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const validTestimonials = useMemo(() => testimonials.filter(validateTestimonial), []);
  const totalTestimonials = validTestimonials.length;

  const visibleTestimonials = useMemo(() => {
    if (totalTestimonials === 0) return [];
    return [0, 1, 2].map((offset) => {
      const index = (currentIndex + offset) % totalTestimonials;
      return validTestimonials[index];
    });
  }, [currentIndex, totalTestimonials, validTestimonials]);

  const nextSlide = () => {
    if (totalTestimonials > 0) {
      setCurrentIndex((prev) => (prev + 1) % totalTestimonials);
    }
  };

  const previousSlide = () => {
    if (totalTestimonials > 0) {
      setCurrentIndex((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
    }
  };

  if (totalTestimonials === 0) {
    return (
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="testimonials-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle title="Customer Testimonials" subtitle="Testimonials are currently unavailable." headingLevel={2} />
        </div>
      </section>
    );
  }

  return (
    <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="testimonials-heading">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow" style={{ background: "var(--gold)", width: "400px", height: "400px", top: "10%", left: "-100px", opacity: 0.1 }} />
        <div className="orb-glow" style={{ background: "var(--orange)", width: "300px", height: "300px", bottom: "10%", right: "-50px", opacity: 0.08 }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <SectionTitle
            badge="Customer Experiences"
            title="What Our Customers Say"
            subtitle="Discover what customers have to say about their experiences with RJ GROUPS and our services. Sample reviews shown for demonstration."
            headingLevel={2}
          />
        </motion.div>

        {/* SAMPLE NOTICE */}
        <motion.div
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl mb-12 max-w-md mx-auto"
          style={{
            background: "rgba(212, 175, 55, 0.1)",
            border: "1px solid rgba(212, 175, 55, 0.2)",
            color: "var(--gold)",
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Shield className="h-4 w-4" aria-hidden="true" />
          <span className="text-sm font-medium">Sample content for development</span>
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {visibleTestimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              className="relative card-hover group p-6 lg:p-7 h-full flex flex-col"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
            >
              <motion.div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: "linear-gradient(135deg, var(--gold), var(--gold-light))" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2 + index * 0.08, duration: 0.5, ease: "easeOut" }}
              />

              {/* QUOTE ICON */}
              <motion.div
                className="text-5xl font-serif leading-none mb-4"
                style={{ color: "rgba(212, 175, 55, 0.3)" }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.08 }}
                aria-hidden="true"
              >
                &quot;
              </motion.div>

              {/* STAR RATING */}
              <motion.div
                className="flex gap-1 mb-5"
                aria-label={`${testimonial.rating} out of 5 stars`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.08 }}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <motion.span
                    key={i}
                    className="text-xl"
                    style={{ color: i < testimonial.rating ? "var(--gold)" : "var(--text-muted)" }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.35 + index * 0.08 + i * 0.05, duration: 0.3 }}
                    aria-hidden="true"
                  >
                    <Star className={`h-5 w-5 ${i < testimonial.rating ? "fill-current" : ""}`} />
                  </motion.span>
                ))}
              </motion.div>

              {/* REVIEW */}
              <motion.p
                className="text-sm sm:text-base leading-relaxed mb-6 flex-1 min-h-[140px]"
                style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.08 }}
              >
                {testimonial.message}
              </motion.p>

              {/* SAMPLE BADGE */}
              {testimonial.sample && (
                <motion.span
                  className="absolute bottom-6 right-6 px-2 py-1 rounded text-xs font-medium"
                  style={{
                    background: "rgba(212, 175, 55, 0.15)",
                    border: "1px solid rgba(212, 175, 55, 0.2)",
                    color: "var(--gold)",
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.08 }}
                >
                  Sample
                </motion.span>
              )}

              {/* CUSTOMER DETAILS */}
              <motion.div
                className="flex items-center gap-4 pt-4 border-t"
                style={{ borderColor: "var(--border)" }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.08 }}
              >
                {/* INITIALS AVATAR */}
                <motion.div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                  style={{ background: "rgba(212, 175, 55, 0.15)", color: "var(--gold)" }}
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  transition={{ duration: 0.3 }}
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </motion.div>

                <div className="min-w-0">
                  <motion.h3 className="font-bold truncate" style={{ color: "var(--text-primary)" }}>
                    {testimonial.name}
                  </motion.h3>
                  <motion.p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                    {testimonial.role}
                  </motion.p>
                  <motion.p className="text-xs flex items-center gap-1 mt-1" style={{ color: "var(--text-muted)" }}>
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {testimonial.location}
                  </motion.p>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* NAVIGATION */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.button
            type="button"
            onClick={previousSlide}
            aria-label="Previous testimonials"
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
            }}
            whileHover={{ scale: 1.1, background: "rgba(212, 175, 55, 0.2)", borderColor: "var(--gold)", color: "var(--gold)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </motion.button>

          <motion.span
            className="text-sm font-semibold px-4"
            style={{ color: "var(--text-secondary)" }}
            aria-live="polite"
          >
            {currentIndex + 1} / {totalTestimonials}
          </motion.span>

          <motion.button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonials"
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
            }}
            whileHover={{ scale: 1.1, background: "rgba(212, 175, 55, 0.2)", borderColor: "var(--gold)", color: "var(--gold)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </motion.button>
        </motion.div>

        {/* BOTTOM CTA */}
        <motion.div
          className="relative mt-16 rounded-3xl p-8 lg:p-16 text-center overflow-hidden"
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

          <motion.h3 className="relative text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Your Experience Matters!
          </motion.h3>

          <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            We value customer feedback and continuously work to improve our services.
          </motion.p>

          <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<MessageSquare className="h-5 w-5" aria-hidden="true" />}>
              Contact Us
            </ButtonLink>
            <ButtonLink href="/enquiry" variant="outline" size="lg">
              Get a Quote
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
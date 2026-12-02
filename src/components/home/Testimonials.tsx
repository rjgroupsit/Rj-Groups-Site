"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { TiltCard } from "@/components/ui/TiltCard";
import { Star, ChevronLeft, ChevronRight, MessageSquare, MapPin } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  message: string;
  rating: number;
  initials: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Arun Kumar",
    role: "Travel Customer",
    message:
      "RJ GROUPS made our family vacation planning effortless. The service was professional, and the entire experience was smooth and comfortable.",
    rating: 5,
    initials: "AK",
    location: "Coimbatore",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Tourism Customer",
    message:
      "Excellent support and friendly coordination. The team helped us plan a wonderful trip and provided clear guidance throughout our journey.",
    rating: 5,
    initials: "PS",
    location: "Chennai",
  },
  {
    id: 3,
    name: "Vijay Raj",
    role: "Vehicle Service Customer",
    message:
      "The booking process was simple and punctual. I appreciate the professional communication and reliable customer support.",
    rating: 4,
    initials: "VR",
    location: "Bangalore",
  },
  {
    id: 4,
    name: "Divya R",
    role: "Accommodation Customer",
    message:
      "The accommodation assistance was very helpful. The team understood our requirements and arranged a comfortable stay quickly.",
    rating: 5,
    initials: "DR",
    location: "Madurai",
  },
  {
    id: 5,
    name: "Karthik S",
    role: "Travel Customer",
    message:
      "A convenient single platform for exploring different services. The team was responsive and supportive whenever we needed assistance.",
    rating: 5,
    initials: "KS",
    location: "Tiruppur",
  },
  {
    id: 6,
    name: "Meena Devi",
    role: "Customer",
    message:
      "Great customer service and a seamless experience. I would gladly recommend contacting the RJ GROUPS team for travel and consultancy needs.",
    rating: 4,
    initials: "MD",
    location: "Salem",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const totalTestimonials = testimonials.length;

  const visibleTestimonials = useMemo(() => {
    return [0, 1, 2].map((offset) => {
      const index = (currentIndex + offset) % totalTestimonials;
      return testimonials[index];
    });
  }, [currentIndex, totalTestimonials]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalTestimonials);
  };

  const previousSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  };

  return (
    <section
      className="relative section-padding"
      style={{ background: "var(--background)" }}
      aria-labelledby="testimonials-heading"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Customer Experiences"
          title="What Our Customers Say"
          subtitle="Discover what clients appreciate about working with RJ GROUPS across our service verticals."
          headingLevel={2}
        />

        {/* TESTIMONIAL CARDS */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          {visibleTestimonials.map((testimonial) => (
            <TiltCard key={testimonial.id} className="mb-0">
              <article
                className="relative card-hover p-5 lg:p-6 h-full flex flex-col card-light-gold"
              >
              {/* STAR RATING */}
              <div className="flex gap-1 mb-3" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating ? "fill-[#d4af37] text-[#d4af37]" : "text-[#444444]"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* REVIEW */}
              <p className="text-sm leading-relaxed mb-5 flex-1 text-[#c2c2c2]">
                &ldquo;{testimonial.message}&rdquo;
              </p>

              {/* CUSTOMER DETAILS */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#d4af37]/15">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 bg-[#d4af37]/15 text-[#f3d56f] border border-[#d4af37]/30"
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">{testimonial.name}</h3>
                  <p className="text-xs text-[#888888] flex items-center gap-1.5 mt-0.5">
                    <span>{testimonial.role}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="h-3 w-3 text-[#d4af37]" aria-hidden="true" />
                      {testimonial.location}
                    </span>
                  </p>
                </div>
              </div>
            </article>
            </TiltCard>
          ))}
        </motion.div>

        {/* NAVIGATION */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous testimonials"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#d4af37]/30 bg-[#141414] text-[#b8b8b8] hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <span className="text-xs font-semibold text-[#b8b8b8] px-2" aria-live="polite">
            {currentIndex + 1} / {totalTestimonials}
          </span>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonials"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#d4af37]/30 bg-[#141414] text-[#b8b8b8] hover:border-[#d4af37] hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          className="relative mt-12 rounded-2xl p-6 sm:p-8 lg:p-10 text-center overflow-hidden border border-[#d4af37]/30"
          style={{
            background:
              "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl sm:text-3xl font-display font-bold mb-2.5 text-white">
            Your Experience Matters
          </h3>
          <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
            We value customer feedback and continuously work to deliver reliable, high-quality service.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <ButtonLink
              href="/contact"
              variant="gold"
              size="md"
              rightIcon={<MessageSquare className="h-4 w-4" aria-hidden="true" />}
            >
              Contact Us
            </ButtonLink>
            <ButtonLink href="/enquiry" variant="outline" size="md">
              Get a Quote
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

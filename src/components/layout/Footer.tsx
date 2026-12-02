"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, Globe, Users, Send, Share2 } from "lucide-react";
import { EMAIL, EMAIL_LINK, OFFICE_ADDRESS, PHONE_NUMBERS, PHONE_LINKS, GOOGLE_MAPS_LINK, SERVICES } from "@/lib/constants";
import Logo from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppFloatingButton";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Careers", href: "/recruitment" },
  { name: "Contact", href: "/contact" },
  { name: "Get a Quote", href: "/enquiry" },
];

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/share/18qxtSBqMK/", icon: Users },
  { name: "Instagram", href: "https://www.instagram.com/rj_groups_official?evlk=d2M1bnRobHZ6dGt2", icon: Share2 },
  { name: "LinkedIn", href: "www.linkedin.com/in/rj-groups-consultancy-hr-undefined-493418453", icon: Globe },
  { name: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=rjgroups2025@gmail.com", icon: Send },
];

// WhatsApp Support
const whatsappNumber = "919994465373";

const whatsappMessage =
  "Hello RJ GROUPS, I would like to enquire about your services.";

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage
)}`;

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative bg-[#050505] text-white border-t border-[#d4af37]/25">
      {/* Subtle top gold accent line */}
      <div
        className="h-[2px] w-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.7), transparent)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* COLUMN 1 - COMPANY INFO */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center" aria-label="RJ GROUPS - Home">
              <Logo variant="footer" showFullName={false} />
            </Link>

            <p className="text-[11px] font-semibold tracking-[0.1em] text-[#d4af37] uppercase">
              Consultancy and Travel Agency Private Limited
            </p>

            <p className="text-sm text-[#a6a6a6] leading-relaxed max-w-sm">
              Your trusted multi-service corporate partner for recruitment, IT &amp; software solutions,
              tourism, travel booking, accommodation, vehicles, and financial services.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#141414] border border-[#d4af37]/25 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#080808] transition-all duration-200"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2 - QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#f3d56f] mb-4">
              Quick Links
            </h3>
            <nav aria-label="Quick links">
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm text-[#b0b0b0] hover:text-[#f3d56f] transition-colors"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* COLUMN 3 - OUR SERVICES */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#f3d56f] mb-4">
              Our Services
            </h3>
            <nav aria-label="Our services">
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm text-[#b0b0b0] hover:text-[#f3d56f] transition-colors"
                    >
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* COLUMN 4 - COMPACT CONTACT INFO */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#f3d56f] mb-4">
              Contact Us
            </h3>

            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-[#b0b0b0] hover:text-[#f3d56f] transition-colors group"
            >
              <MapPin className="h-4 w-4 text-[#d4af37] shrink-0 mt-1" aria-hidden="true" />
              <span className="leading-relaxed text-xs sm:text-sm">
                {OFFICE_ADDRESS}
              </span>
            </a>

            <div className="flex items-start gap-3 text-sm">
              <Phone className="h-4 w-4 text-[#d4af37] shrink-0 mt-1" aria-hidden="true" />
              <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                {PHONE_NUMBERS.map((phone, index) => (
                  <a
                    key={phone}
                    href={PHONE_LINKS[index]}
                    className="text-xs sm:text-sm text-[#b0b0b0] hover:text-[#f3d56f] transition-colors whitespace-nowrap"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <a
              href={EMAIL_LINK}
              className="flex items-center gap-3 text-sm text-[#b0b0b0] hover:text-[#f3d56f] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#d4af37] shrink-0" aria-hidden="true" />
              <span className="break-all">{EMAIL}</span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#25D366]/12 border border-[#25D366]/35 text-[#4ade80] hover:bg-[#25D366]/20 transition-colors text-xs sm:text-sm font-medium mt-1"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Support</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-8 pt-5 border-t border-[#d4af37]/15 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#8a8a8a]">
          <p>© {currentYear} RJ GROUPS Consultancy and Travel Agency Private Limited. All Rights Reserved.</p>

          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#f3d56f] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#f3d56f] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/enquiry" className="hover:text-[#f3d56f] transition-colors">
              Enquiry
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

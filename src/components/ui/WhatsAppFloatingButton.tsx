"use client";

import { motion } from "framer-motion";

export function WhatsAppIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.652 2.667 2.671 8.647 2.671 16c0 2.351.615 4.648 1.784 6.671L2.56 29.591l7.093-1.859A13.275 13.275 0 0 0 16.004 29.333c7.352 0 13.333-5.98 13.333-13.333S23.356 2.667 16.004 2.667Zm0 24.427c-2.008 0-3.973-.539-5.689-1.559l-.408-.243-4.209 1.104 1.124-4.104-.265-.421A11.022 11.022 0 0 1 4.91 16c0-6.117 4.977-11.093 11.094-11.093 6.116 0 11.093 4.976 11.093 11.093 0 6.117-4.977 11.094-11.093 11.094Zm6.085-8.308c-.333-.167-1.973-.973-2.279-1.084-.306-.111-.528-.167-.751.167-.222.333-.861 1.084-1.056 1.306-.195.222-.389.25-.722.083-.333-.167-1.408-.519-2.681-1.654-.991-.884-1.66-1.976-1.855-2.309-.194-.333-.021-.513.146-.679.15-.15.333-.389.5-.584.167-.194.222-.333.333-.556.111-.222.056-.417-.028-.584-.083-.167-.75-1.806-1.028-2.474-.271-.651-.546-.563-.751-.573-.194-.01-.417-.012-.639-.012-.223 0-.584.083-.89.417-.306.333-1.167 1.14-1.167 2.78 0 1.639 1.195 3.224 1.362 3.446.167.222 2.352 3.591 5.698 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.973-.806 2.251-1.585.278-.779.278-1.446.194-1.585-.083-.139-.306-.222-.639-.389Z" />
    </svg>
  );
}

export default function WhatsAppFloatingButton() {
  const whatsappUrl =
    "https://wa.me/919443679373?text=Hello%20RJ%20GROUPS%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"
    >
      <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-[#141414] text-white border border-[#d4af37]/30 shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap">
        Chat on WhatsApp
      </span>

      <motion.div
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white"
        style={{
          background: "#25D366",
          boxShadow: "0 10px 28px -6px rgba(37, 211, 102, 0.6), 0 0 0 2px rgba(255, 255, 255, 0.85)",
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </motion.div>
    </a>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.678-1.635-.93-2.241-.244-.589-.493-.509-.678-.518-.176-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376s-1.054 1.029-1.054 2.509 1.079 2.91 1.229 3.111c.15.2 2.123 3.242 5.143 4.547.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 1.892.527 3.662 1.444 5.176L2 22l4.982-1.399A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182c-1.628 0-3.143-.497-4.404-1.353l-.316-.214-3.265.916.916-3.18-.214-.34A8.143 8.143 0 0 1 3.818 12c0-4.519 3.663-8.182 8.182-8.182 4.519 0 8.182 3.663 8.182 8.182 0 4.519-3.663 8.182-8.182 8.182z"
      />
    </svg>
  );
}

export default function FloatingActionButton() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { root: null, threshold: 0.1 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence mode="wait">
        {isFooterVisible ? (
          /* Back to Top Button */
          <motion.button
            key="back-to-top"
            onClick={scrollToTop}
            initial={{ scale: 0.5, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            aria-label="Scroll back to top"
            className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-white text-[#1262af] shadow-xl shadow-black/25 ring-2 ring-[#1262af]/20 transition-transform duration-200 hover:scale-110 active:scale-95"
          >
            <ArrowUp className="h-6 w-6 stroke-[2.5]" />
          </motion.button>
        ) : (
          /* Persistent WhatsApp Button */
          <motion.a
            key="whatsapp-float"
            href="https://wa.me/211920000000"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0.5, rotate: 90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            aria-label="Chat on WhatsApp"
            className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-[#1262af] text-white shadow-xl shadow-[#1262af]/40 ring-4 ring-white/20 transition-transform duration-200 hover:scale-110 hover:bg-blue-600 active:scale-95"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
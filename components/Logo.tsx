"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface LogoProps {
  href?: string;
  width?: number;
  height?: number;
  className?: string;
  collapsed?: boolean;
  dark?: boolean;
}

export default function Logo({
  href,
  width = 34,
  height = 34,
  className = "",
  collapsed = false,
  dark = false,
}: LogoProps) {
  const content = (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* PNG Icon */}
      <Image
        src="/logo.png"
        alt="Future Mind Agency"
        width={width}
        height={height}
        priority
        className="h-8 w-8 shrink-0 object-contain sm:h-8.5 sm:w-8.5"
      />

      {/* Brand Text (Folds into icon when navbar scrolls/collapses) */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, width: 0, filter: "blur(4px)" }}
            animate={{ opacity: 1, width: "auto", filter: "blur(0px)" }}
            exit={{ opacity: 0, width: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden whitespace-nowrap leading-none"
          >
            <span
              className={`text-sm font-extrabold tracking-tight sm:text-[15px] ${
                dark ? "text-white" : "text-slate-900"
              }`}
            >
              FUTURE MIND
            </span>
            <span className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.22em] text-[#1262af]">
              AGENCY
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}
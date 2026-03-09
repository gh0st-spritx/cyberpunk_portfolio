"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import GlitchText from "./GlitchText";
import { motion } from "motion/react";

const LINKS = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/works", label: "WORKS" },
  { href: "/certifications", label: "CERTIFICATIONS" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed right-0 top-0 z-40 flex h-full w-16 flex-col items-center justify-center border-l border-white/10 bg-black/50 backdrop-blur-md sm:w-24">
      <div className="flex h-full flex-col items-center justify-center space-y-12">
        {LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group relative flex items-center justify-center interactive"
            >
              <div className="absolute right-full mr-4 hidden whitespace-nowrap font-mono text-sm tracking-widest opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
                <GlitchText
                  text={link.label}
                  color={isActive ? "magenta" : "cyan"}
                />
              </div>
              <div className="relative flex h-8 w-8 items-center justify-center">
                <div
                  className={`absolute h-2 w-2 rotate-45 border transition-all duration-300 ${
                    isActive
                      ? "border-magenta-500 bg-magenta-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]"
                      : "border-cyan-400 group-hover:bg-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                  }`}
                />
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute h-6 w-6 rotate-45 border border-magenta-500/50"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

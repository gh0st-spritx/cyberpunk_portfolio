"use client";

import { motion } from "motion/react";
import CyberFrame from "@/components/CyberFrame";
import DecryptionText from "@/components/DecryptionText";
import GlitchText from "@/components/GlitchText";
import Link from "next/link";

export default function Certifications() {
  const certs = [
    {
      id: "CERT_01",
      title: "IELTS Band 7",
      issuer: "British Council / IDP",
      link: "#", // Placeholder
      color: "cyan" as const,
    },
    {
      id: "CERT_02",
      title: "CompTIA ITF+",
      issuer: "CompTIA",
      link: "#", // Placeholder
      color: "magenta" as const,
    },
    {
      id: "CERT_03",
      title: "Google AI Professional Certificate",
      issuer: "Google",
      link: "#", // Placeholder
      color: "green" as const,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-start p-8 pt-24 sm:p-24"
    >
      <div className="w-full max-w-4xl space-y-12">
        <div className="border-b border-green-500/30 pb-4">
          <h1 className="font-display text-4xl font-bold uppercase tracking-tighter sm:text-6xl">
            <GlitchText text="CREDENTIALS" color="green" />
          </h1>
          <div className="mt-2 font-mono text-xs tracking-widest text-green-500">
            <DecryptionText
              text="VERIFIED_CERTIFICATES // STATUS: VALID"
              speed={20}
            />
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {certs.map((cert, index) => (
            <Link
              key={cert.id}
              href={cert.link}
              className="interactive group block h-full"
            >
              <CyberFrame
                title={cert.id}
                color={cert.color}
                className="h-full transition-transform duration-300 group-hover:-translate-y-2"
              >
                <div className="flex h-full flex-col justify-between space-y-6 font-mono">
                  <div>
                    <h3
                      className={`text-lg font-bold mb-2 ${cert.color === "cyan" ? "text-cyan-400" : cert.color === "magenta" ? "text-magenta-500" : "text-green-500"}`}
                    >
                      {cert.title}
                    </h3>
                    <p className="text-xs text-white/60 uppercase tracking-widest">
                      ISSUER: {cert.issuer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-white/40">VERIFY_LINK</span>
                    <span
                      className={`h-2 w-2 rounded-full animate-pulse ${cert.color === "cyan" ? "bg-cyan-400" : cert.color === "magenta" ? "bg-magenta-500" : "bg-green-500"}`}
                    />
                  </div>
                </div>
              </CyberFrame>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

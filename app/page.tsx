"use client";

import { useState } from "react";
import TerminalPreloader from "@/components/TerminalPreloader";
import DecryptionText from "@/components/DecryptionText";
import GlitchText from "@/components/GlitchText";
import CyberFrame from "@/components/CyberFrame";
import { motion } from "motion/react";
import Link from "next/link";

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && (
        <TerminalPreloader onComplete={() => setShowPreloader(false)} />
      )}

      {!showPreloader && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex min-h-screen flex-col items-center justify-center p-8 sm:p-24"
        >
          <div className="w-full max-w-4xl">
            <div className="mb-8 flex items-center space-x-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50" />
              <div className="font-mono text-xs tracking-widest text-cyan-400">
                <DecryptionText
                  text="SYSTEM_NOMINAL // STATUS: ONLINE"
                  speed={30}
                />
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50" />
            </div>

            <div className="relative z-10 text-center">
              <h1 className="mb-4 font-display text-5xl font-bold uppercase tracking-tighter sm:text-8xl">
                <GlitchText text="Soumik Halder" color="cyan" />
              </h1>
              <h2 className="mb-12 font-mono text-xl tracking-widest text-magenta-500 sm:text-3xl">
                <DecryptionText
                  text="AI PROMPT ENGINEER"
                  speed={40}
                  delay={500}
                />
              </h2>

              <div className="mx-auto max-w-2xl text-white/70">
                <p className="mb-8 font-mono text-sm leading-relaxed sm:text-base">
                  <DecryptionText
                    text="Specializing in advanced prompt optimization and LLM interaction. Architecting structured prompts, synthesizing data insights, and engineering high-quality AI-generated content for the grid."
                    speed={20}
                    delay={1000}
                  />
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.5 }}
                className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-8 sm:space-y-0"
              >
                <Link
                  href="/about"
                  className="interactive group relative w-full sm:w-auto"
                >
                  <CyberFrame color="cyan" className="w-full">
                    <div className="flex items-center justify-center space-x-2 px-8 py-3 font-mono text-sm font-bold tracking-widest text-white transition-colors group-hover:text-cyan-400">
                      <span>INITIALIZE_PROFILE</span>
                      <span className="animate-pulse text-cyan-400">_</span>
                    </div>
                  </CyberFrame>
                </Link>

                <Link
                  href="/works"
                  className="interactive group relative w-full sm:w-auto"
                >
                  <CyberFrame color="magenta" className="w-full">
                    <div className="flex items-center justify-center space-x-2 px-8 py-3 font-mono text-sm font-bold tracking-widest text-white transition-colors group-hover:text-magenta-500">
                      <span>ACCESS_DATABANKS</span>
                      <span className="animate-pulse text-magenta-500">_</span>
                    </div>
                  </CyberFrame>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

"use client";

import { motion } from "motion/react";
import CyberFrame from "@/components/CyberFrame";
import DecryptionText from "@/components/DecryptionText";
import GlitchText from "@/components/GlitchText";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-start p-8 pt-24 sm:p-24"
    >
      <div className="w-full max-w-4xl space-y-12">
        <div className="border-b border-cyan-400/30 pb-4">
          <h1 className="font-display text-4xl font-bold uppercase tracking-tighter sm:text-6xl">
            <GlitchText text="PROFILE_DATA" color="cyan" />
          </h1>
          <div className="mt-2 font-mono text-xs tracking-widest text-cyan-400">
            <DecryptionText
              text="SUBJECT: SOUMIK HALDER // ROLE: AI PROMPT ENGINEER"
              speed={20}
            />
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Summary */}
          <CyberFrame title="SUMMARY_LOG" color="cyan" className="h-full">
            <div className="space-y-4 font-mono text-sm leading-relaxed text-white/80">
              <p>
                <DecryptionText
                  text="AI prompt engineer and certified AI professional specializing in advanced prompt optimization and LLM interaction."
                  speed={10}
                />
              </p>
              <p>
                <DecryptionText
                  text="Skilled at designing structured prompts, synthesizing data insights, and creating high-quality AI-generated content."
                  speed={10}
                  delay={500}
                />
              </p>
              <p>
                <DecryptionText
                  text="Proven ability to develop evaluation criteria and meet deadlines in independent research settings."
                  speed={10}
                  delay={1000}
                />
              </p>
            </div>
          </CyberFrame>

          {/* Languages & Education */}
          <div className="space-y-8">
            <CyberFrame title="EDUCATION_RECORDS" color="magenta">
              <div className="space-y-6 font-mono">
                <div>
                  <h4 className="text-magenta-500 font-bold">
                    NORTH SOUTH UNIVERSITY
                  </h4>
                  <p className="text-xs text-white/60">
                    BSC in CSE // 2025 - Ongoing
                  </p>
                </div>
                <div>
                  <h4 className="text-magenta-500 font-bold">
                    SUNARBAN ADARSHA COLLEGE
                  </h4>
                  <p className="text-xs text-white/60">
                    HSC in science // 2022 - 2024
                  </p>
                  <p className="text-xs text-cyan-400">GPA 5.00/5.00</p>
                </div>
              </div>
            </CyberFrame>

            <CyberFrame title="LANGUAGE_MODULES" color="green">
              <ul className="space-y-2 font-mono text-sm text-white/80">
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">{">"}</span>
                  <span>Bengali (Native)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">{">"}</span>
                  <span>English (Professional Working Proficiency)</span>
                </li>
              </ul>
            </CyberFrame>
          </div>
        </div>

        {/* Skills */}
        <CyberFrame title="CORE_COMPETENCIES" color="yellow">
          <div className="grid gap-6 font-mono text-sm sm:grid-cols-2">
            <div className="space-y-2">
              <h4 className="text-yellow-400 font-bold border-b border-yellow-400/30 pb-1">
                Artificial Intelligence
              </h4>
              <p className="text-white/70">
                Advanced Prompt Engineering, LLM Interaction, AI-Assisted App
                Building, AI Data Analysis, Generative Content Strategy,
                Structured Brainstorming.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-yellow-400 font-bold border-b border-yellow-400/30 pb-1">
                Programming & Development
              </h4>
              <p className="text-white/70">C, Python, Rapid Prototyping.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-yellow-400 font-bold border-b border-yellow-400/30 pb-1">
                IT Infrastructure & Security
              </h4>
              <p className="text-white/70">
                IT Fundamentals, Hardware & Software Troubleshooting, Linux
                Environments (Debian, Kali, Arch, Fedora, Pop!_OS), Network
                Reconnaissance (Nmap, Metasploit).
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-yellow-400 font-bold border-b border-yellow-400/30 pb-1">
                Multimedia & Production
              </h4>
              <p className="text-white/70">
                Professional Video Editing, Post-Production, DaVinci Resolve
                Studio, Adobe Premiere Pro.
              </p>
            </div>
          </div>
        </CyberFrame>
      </div>
    </motion.div>
  );
}

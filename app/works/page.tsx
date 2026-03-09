"use client";

import { motion } from "motion/react";
import CyberFrame from "@/components/CyberFrame";
import DecryptionText from "@/components/DecryptionText";
import GlitchText from "@/components/GlitchText";

export default function Works() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-start p-8 pt-24 sm:p-24"
    >
      <div className="w-full max-w-4xl space-y-12">
        <div className="border-b border-magenta-500/30 pb-4">
          <h1 className="font-display text-4xl font-bold uppercase tracking-tighter sm:text-6xl">
            <GlitchText text="WORK_ARCHIVES" color="magenta" />
          </h1>
          <div className="mt-2 font-mono text-xs tracking-widest text-magenta-500">
            <DecryptionText
              text="DATABASE: PROJECTS & EXPERIENCE // ACCESS: GRANTED"
              speed={20}
            />
          </div>
        </div>

        {/* Experience */}
        <CyberFrame title="EXPERIENCE_LOG" color="magenta">
          <div className="space-y-6 font-mono">
            <div className="border-l-2 border-magenta-500 pl-4 py-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-lg font-bold text-magenta-500">
                  Freelance AI Prompt Engineer & Developer
                </h3>
                <span className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded">
                  2025 - 2026
                </span>
              </div>
              <p className="text-xs text-cyan-400 mb-4">Self-employed</p>

              <ul className="space-y-4 text-sm text-white/80 list-none">
                <li className="relative pl-4">
                  <span className="absolute left-0 top-1.5 h-1.5 w-1.5 bg-magenta-500" />
                  <DecryptionText
                    text="Engineered and refined complex, multi-constraint prompts for Large Language Models (LLMs), significantly improving response accuracy and output quality for diverse client use cases using advanced prompt optimisation techniques."
                    speed={5}
                  />
                </li>
                <li className="relative pl-4">
                  <span className="absolute left-0 top-1.5 h-1.5 w-1.5 bg-magenta-500" />
                  <DecryptionText
                    text="Accelerated software prototyping and deployment by integrating AI-assisted development workflows, utilising languages like Python and C to rapidly build, test, and troubleshoot robust applications."
                    speed={5}
                    delay={500}
                  />
                </li>
                <li className="relative pl-4">
                  <span className="absolute left-0 top-1.5 h-1.5 w-1.5 bg-magenta-500" />
                  <DecryptionText
                    text="Synthesised complex datasets and extracted actionable insights using AI-driven data analysis tools, directly supporting and informing client business strategies."
                    speed={5}
                    delay={1000}
                  />
                </li>
                <li className="relative pl-4">
                  <span className="absolute left-0 top-1.5 h-1.5 w-1.5 bg-magenta-500" />
                  <DecryptionText
                    text="Spearheaded the creation of high-impact multimedia marketing materials, combining generative AI tools with professional editing software like DaVinci Resolve Studio and Adobe Premiere Pro to deliver polished, engaging content for client marketing campaigns."
                    speed={5}
                    delay={1500}
                  />
                </li>
              </ul>
            </div>
          </div>
        </CyberFrame>

        {/* Projects */}
        <div className="grid gap-8 md:grid-cols-2">
          <CyberFrame title="PROJECT_01" color="cyan" className="h-full">
            <div className="space-y-4 font-mono">
              <h3 className="text-lg font-bold text-cyan-400">
                Market Alert Bot
              </h3>
              <div className="flex space-x-2">
                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 text-xs">
                  Python
                </span>
                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 text-xs">
                  AI
                </span>
              </div>
              <p className="text-sm text-white/80">
                AI-prototyped real-time price tracker.
              </p>
            </div>
          </CyberFrame>

          <CyberFrame title="PROJECT_02" color="cyan" className="h-full">
            <div className="space-y-4 font-mono">
              <h3 className="text-lg font-bold text-cyan-400">
                Data Scraper Utility
              </h3>
              <div className="flex space-x-2">
                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 text-xs">
                  Python
                </span>
                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 text-xs">
                  Automation
                </span>
              </div>
              <p className="text-sm text-white/80">
                AI-prototyped tool for automated Telegram data extraction.
              </p>
            </div>
          </CyberFrame>

          <CyberFrame
            title="PROJECT_03"
            color="cyan"
            className="h-full md:col-span-2"
          >
            <div className="space-y-4 font-mono">
              <h3 className="text-lg font-bold text-cyan-400">
                Tic-Tac-Toe Game
              </h3>
              <div className="flex space-x-2">
                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 text-xs">
                  C
                </span>
                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 text-xs">
                  Game Dev
                </span>
              </div>
              <p className="text-sm text-white/80">
                Classic Tic-Tac-Toe game implementation in C.
              </p>
            </div>
          </CyberFrame>
        </div>
      </div>
    </motion.div>
  );
}

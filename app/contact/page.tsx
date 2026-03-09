"use client";

import { motion } from "motion/react";
import CyberFrame from "@/components/CyberFrame";
import DecryptionText from "@/components/DecryptionText";
import GlitchText from "@/components/GlitchText";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Globe,
  Linkedin,
  Facebook,
  Twitter,
  Github,
} from "lucide-react";

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-start p-8 pt-24 sm:p-24"
    >
      <div className="w-full max-w-4xl space-y-12">
        <div className="border-b border-yellow-400/30 pb-4">
          <h1 className="font-display text-4xl font-bold uppercase tracking-tighter sm:text-6xl">
            <GlitchText text="COMM_LINK" color="yellow" />
          </h1>
          <div className="mt-2 font-mono text-xs tracking-widest text-yellow-400">
            <DecryptionText
              text="ESTABLISHING_SECURE_CONNECTION // WAITING_FOR_INPUT"
              speed={20}
            />
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact Info */}
          <CyberFrame title="DIRECT_CHANNELS" color="yellow" className="h-full">
            <div className="space-y-6 font-mono text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex h-10 w-10 items-center justify-center border border-yellow-400/50 bg-yellow-400/10 text-yellow-400">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">VOICE_COMMS</p>
                  <a
                    href="tel:+8801553425102"
                    className="text-white hover:text-yellow-400 interactive"
                  >
                    +88 01553425102
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex h-10 w-10 items-center justify-center border border-yellow-400/50 bg-yellow-400/10 text-yellow-400">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">ENCRYPTED_MAIL</p>
                  <a
                    href="mailto:soumikhalder.edu@gmail.com"
                    className="text-white hover:text-yellow-400 interactive"
                  >
                    soumikhalder.edu@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex h-10 w-10 items-center justify-center border border-yellow-400/50 bg-yellow-400/10 text-yellow-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">PHYSICAL_LOCATION</p>
                  <p className="text-white">Bashundhara Residential Area</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex h-10 w-10 items-center justify-center border border-yellow-400/50 bg-yellow-400/10 text-yellow-400">
                  <Globe size={18} />
                </div>
                <div>
                  <p className="text-xs text-white/50">GRID_NODE</p>
                  <a
                    href="http://soumik.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-yellow-400 interactive"
                  >
                    http://soumik.me
                  </a>
                </div>
              </div>
            </div>
          </CyberFrame>

          {/* Social Links */}
          <CyberFrame title="SOCIAL_NETWORKS" color="cyan" className="h-full">
            <div className="grid grid-cols-2 gap-4 font-mono text-sm">
              <Link
                href="https://www.linkedin.com/in/soumik-halder-spritx/"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive group flex flex-col items-center justify-center space-y-2 border border-cyan-400/30 bg-cyan-400/5 p-6 transition-colors hover:bg-cyan-400/20"
              >
                <Linkedin size={24} className="text-cyan-400" />
                <span className="text-white group-hover:text-cyan-400">
                  LINKEDIN
                </span>
              </Link>

              <Link
                href="#"
                className="interactive group flex flex-col items-center justify-center space-y-2 border border-cyan-400/30 bg-cyan-400/5 p-6 transition-colors hover:bg-cyan-400/20"
              >
                <Github size={24} className="text-cyan-400" />
                <span className="text-white group-hover:text-cyan-400">
                  GITHUB
                </span>
              </Link>

              <Link
                href="#"
                className="interactive group flex flex-col items-center justify-center space-y-2 border border-cyan-400/30 bg-cyan-400/5 p-6 transition-colors hover:bg-cyan-400/20"
              >
                <Twitter size={24} className="text-cyan-400" />
                <span className="text-white group-hover:text-cyan-400">
                  TWITTER
                </span>
              </Link>

              <Link
                href="#"
                className="interactive group flex flex-col items-center justify-center space-y-2 border border-cyan-400/30 bg-cyan-400/5 p-6 transition-colors hover:bg-cyan-400/20"
              >
                <Facebook size={24} className="text-cyan-400" />
                <span className="text-white group-hover:text-cyan-400">
                  FACEBOOK
                </span>
              </Link>
            </div>
          </CyberFrame>
        </div>
      </div>
    </motion.div>
  );
}

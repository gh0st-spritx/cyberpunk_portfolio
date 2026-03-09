"use client";

import React, { useState } from "react";

interface GlitchTextProps {
  text: string;
  as?: React.ElementType;
  className?: string;
  color?: "cyan" | "magenta" | "green" | "yellow" | "white";
}

const COLORS = {
  cyan: "text-cyan-400",
  magenta: "text-magenta-500",
  green: "text-green-500",
  yellow: "text-yellow-400",
  white: "text-white",
};

export default function GlitchText({
  text,
  as: Tag = "span",
  className = "",
  color = "cyan",
}: GlitchTextProps) {
  const [isHovered, setIsHovered] = useState(false);
  const colorClass = COLORS[color];

  return (
    <Tag
      className={`relative inline-block font-mono font-bold uppercase tracking-widest ${colorClass} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-text={text}
    >
      <span className={isHovered ? "invisible" : "visible"}>{text}</span>

      {/* Glitch Layers */}
      {isHovered && (
        <>
          <span
            className="absolute left-0 top-0 -ml-[2px] animate-glitch-1 text-red-500 mix-blend-screen"
            aria-hidden="true"
            data-text={text}
          >
            {text}
          </span>
          <span
            className="absolute left-0 top-0 ml-[2px] animate-glitch-2 text-blue-500 mix-blend-screen"
            aria-hidden="true"
            data-text={text}
          >
            {text}
          </span>
          <span
            className="absolute left-0 top-0 animate-glitch-3 text-white mix-blend-screen"
            aria-hidden="true"
            data-text={text}
          >
            {text}
          </span>
        </>
      )}
    </Tag>
  );
}

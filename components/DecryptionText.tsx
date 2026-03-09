"use client";

import { useEffect, useState } from "react";

interface DecryptionTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

export default function DecryptionText({
  text,
  speed = 50,
  delay = 0,
  className = "",
}: DecryptionTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;

    const startAnimation = () => {
      setIsAnimating(true);
      let iteration = 0;
      const maxIterations = text.length;

      intervalId = setInterval(() => {
        setDisplayText((prev) => {
          return text
            .split("")
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              if (char === " ") return " ";
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("");
        });

        if (iteration >= maxIterations) {
          clearInterval(intervalId);
          setIsAnimating(false);
        }

        iteration += 1 / 3; // Controls how many random chars before locking
      }, speed);
    };

    timeoutId = setTimeout(startAnimation, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return <span className={className}>{displayText}</span>;
}

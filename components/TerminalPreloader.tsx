"use client";

import { useEffect, useState } from "react";

const BOOT_SEQUENCE = [
  "INIT_SYSTEM_KERNEL...",
  "LOADING_MODULES: [OK]",
  "MOUNTING_DRIVES: /dev/sda1 [OK]",
  "ESTABLISHING_SECURE_CONNECTION...",
  "HANDSHAKE_PROTOCOL: ACCEPTED",
  "DECRYPTING_USER_DATA...",
  "ACCESS_GRANTED.",
  "WELCOME_TO_THE_GRID.",
];

export default function TerminalPreloader({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentLineIndex >= BOOT_SEQUENCE.length) {
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(onComplete, 500); // Wait for fade out
      }, 1000);
      return;
    }

    const currentLine = BOOT_SEQUENCE[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      const timeout = setTimeout(
        () => {
          setLines((prev) => {
            const newLines = [...prev];
            if (newLines[currentLineIndex] === undefined) {
              newLines[currentLineIndex] = "";
            }
            newLines[currentLineIndex] += currentLine[currentCharIndex];
            return newLines;
          });
          setCurrentCharIndex((prev) => prev + 1);
        },
        Math.random() * 30 + 10,
      ); // Random typing speed

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 200); // Pause between lines
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, currentCharIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-start justify-start bg-black p-8 font-mono text-sm text-green-500 transition-opacity duration-500 ${
        isComplete ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(0,255,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
      <div className="z-10 w-full max-w-3xl">
        {lines.map((line, i) => (
          <div key={i} className="mb-1 leading-tight">
            <span className="mr-2 text-green-700">{">"}</span>
            {line}
            {i === currentLineIndex &&
              currentCharIndex < BOOT_SEQUENCE[i].length && (
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-green-500" />
              )}
          </div>
        ))}
        {currentLineIndex >= BOOT_SEQUENCE.length && (
          <div className="mt-4 animate-pulse text-green-400">
            [SYSTEM_READY]
          </div>
        )}
      </div>
    </div>
  );
}

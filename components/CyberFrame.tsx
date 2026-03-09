import { ReactNode } from "react";

interface CyberFrameProps {
  children: ReactNode;
  title?: string;
  className?: string;
  color?: "cyan" | "magenta" | "green" | "yellow";
}

const COLORS = {
  cyan: "border-cyan-400 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]",
  magenta:
    "border-magenta-500 text-magenta-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]",
  green:
    "border-green-500 text-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]",
  yellow:
    "border-yellow-400 text-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]",
};

export default function CyberFrame({
  children,
  title,
  className = "",
  color = "cyan",
}: CyberFrameProps) {
  const colorClasses = COLORS[color];

  return (
    <div className={`relative p-[2px] ${className}`}>
      {/* Outer Glow Border */}
      <div
        className={`absolute inset-0 border bg-transparent ${colorClasses} [clip-path:polygon(0_10px,10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%)]`}
      />

      {/* Inner Content Area */}
      <div className="relative h-full w-full bg-black/80 p-4 [clip-path:polygon(0_10px,10px_0,100%_0,100%_calc(100%-10px),calc(100%-10px)_100%,0_100%)] backdrop-blur-sm">
        {/* Micro-labels */}
        <div className="absolute left-2 top-2 flex items-center space-x-2 font-mono text-[8px] uppercase tracking-widest text-white/50">
          <span className="h-1 w-1 rounded-full bg-red-500 animate-pulse" />
          <span>SECURE</span>
          <span className="hidden sm:inline">| OVERCLOCKED</span>
        </div>

        {/* Title Bar */}
        {title && (
          <div className="mb-4 mt-2 flex items-center justify-between border-b border-white/10 pb-2">
            <h3
              className={`font-mono text-sm font-bold uppercase tracking-wider ${colorClasses.split(" ")[1]}`}
            >
              {title}
            </h3>
            <div className="flex space-x-1">
              <div
                className={`h-1 w-4 ${colorClasses.split(" ")[0]} bg-current`}
              />
              <div
                className={`h-1 w-2 ${colorClasses.split(" ")[0]} bg-current opacity-50`}
              />
              <div
                className={`h-1 w-1 ${colorClasses.split(" ")[0]} bg-current opacity-25`}
              />
            </div>
          </div>
        )}

        {/* Corner Accents */}
        <div
          className={`absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 ${colorClasses.split(" ")[0]}`}
        />
        <div
          className={`absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 ${colorClasses.split(" ")[0]}`}
        />

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

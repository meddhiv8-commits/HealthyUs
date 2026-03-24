import React from "react";

const HealthyUsHologram = ({ className = "w-full h-72 lg:h-96" }) => {
  return (
    <div
      className={`${className} rounded-2xl relative overflow-hidden bg-gradient-to-br from-emerald-900/60 to-teal-900/60 border-4 border-gradient-emerald backdrop-blur-2xl shadow-[0_0_60px_rgba(16,185,129,0.6)] animate-float`}
    >
      {/* Main Logo Ring */}
      <div className="absolute inset-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-2 border-emerald-400/50 shadow-inner animate-pulse-glow"></div>

      {/* HEALTHY */}
      <div className="absolute top-12 left-8 w-48 h-16">
        <svg viewBox="0 0 200 60" className="w-full h-full">
          <text
            x="10"
            y="40"
            fontFamily="'Inter', monospace"
            fontSize="32"
            fontWeight="900"
            fill="url(#healthyGradient)"
            stroke="#10b981"
            strokeWidth="1"
            letterSpacing="-1"
          >
            HEALTHY
          </text>
          <defs>
            <linearGradient
              id="healthyGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="20%"
            >
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* US */}
      <div className="absolute bottom-16 right-12 w-36 h-20">
        <svg viewBox="0 0 150 70" className="w-full h-full">
          <text
            x="20"
            y="45"
            fontFamily="'Inter', monospace"
            fontSize="42"
            fontWeight="900"
            fill="url(#usGradient)"
            stroke="#14b8a6"
            strokeWidth="1.5"
            letterSpacing="0"
          >
            US
          </text>
          <defs>
            <linearGradient id="usGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="50%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Orbiting Nodes */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 bg-emerald-400 rounded-full shadow-lg animate-orbit"
          style={{
            "--orbit-delay": `${i * 0.15}s`,
            "--orbit-size": `${8 + i * 1.5}px`,
            animationDuration: "8s",
            animationDelay: `var(--orbit-delay)`,
          }}
        />
      ))}

      {/* Scan Lines */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/5 to-transparent animate-scan-horizontal opacity-80"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-400/5 to-transparent animate-scan-vertical opacity-60"></div>

      {/* Power Core */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 shadow-[0_0_40px_rgba(16,185,129,0.8)] animate-pulse-ring"></div>

      {/* Control HUD */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-xs font-mono tracking-wider text-emerald-300/90">
        <div>HEALTHY US • FITNESS ECOSYSTEM</div>
        <div className="text-teal-300/80 animate-pulse text-[10px]">
          SCANNING BIOMETRICS • INTERACTIVE
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(16,185,129,0.4); }
          50% { box-shadow: 0 0 50px rgba(16,185,129,0.8); }
        }
        @keyframes scan-horizontal {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scan-vertical {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(var(--orbit-size)) rotate(0deg) scale(1); }
          100% { transform: rotate(360deg) translateX(var(--orbit-size)) rotate(-360deg) scale(1.1); }
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(16,185,129,0.7); }
          70% { box-shadow: 0 0 0 20px rgba(16,185,129,0); }
          100% { box-shadow: 0 0 0 0 rgba(16,185,129,0); }
        }
        .border-gradient-emerald {
          box-shadow: inset 0 0 0 2px transparent;
          background: linear-gradient(white, white) padding-box, 
                      linear-gradient(45deg, #10b981, #34d399, #14b8a6) border-box;
        }
      `}</style>
    </div>
  );
};

export default HealthyUsHologram;

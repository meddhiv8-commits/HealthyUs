import React from "react";

const HologramCanvas = ({ className = "w-full h-[500px] lg:h-[600px]" }) => {
  return (
    <div
      className={`${className} rounded-2xl bg-gradient-to-br from-emerald-900/80 to-blue-900/80 border-2 border-emerald-400/50 shadow-2xl shadow-emerald-500/25 flex items-center justify-center overflow-hidden`}
    >
      {/* Professional Fitness Hologram Placeholder */}
      <div className="relative w-4/5 h-4/5 flex flex-col items-center justify-center p-8">
        {/* Central Body Scan */}
        <div className="relative w-64 h-96 bg-gradient-to-b from-emerald-500/30 to-blue-500/20 rounded-3xl border border-emerald-400/50 shadow-[0_0_50px_rgba(16,185,129,0.4)] animate-pulse-glow mb-6">
          {/* Muscle Definition Lines */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent animate-scanline"></div>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-px h-12 bg-gradient-to-b from-emerald-400 to-transparent animate-pulse"></div>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-px h-12 bg-gradient-to-t from-emerald-400 to-transparent animate-[pulse_1.5s_0.5s_infinite]"></div>
          <div className="absolute top-1/2 left-8 w-12 h-px bg-gradient-to-r from-emerald-400 to-transparent animate-pulse"></div>
          <div className="absolute top-1/2 right-8 w-12 h-px bg-gradient-to-l from-emerald-400 to-transparent animate-[pulse_1.5s_0.3s_infinite]"></div>

          {/* Muscle Labels */}
          <div className="absolute top-12 left-4 text-xs font-bold text-emerald-300 tracking-wider animate-pulse opacity-80">
            DELTS
          </div>
          <div className="absolute top-32 left-4 text-xs font-bold text-emerald-200 tracking-wider animate-[pulse_1.5s_0.2s_infinite] opacity-75">
            PECS
          </div>
          <div className="absolute top-52 left-4 text-xs font-bold text-blue-300 tracking-wider animate-[pulse_1.5s_0.4s_infinite] opacity-80">
            LATS
          </div>
          <div className="absolute bottom-20 left-4 text-xs font-bold text-emerald-200 tracking-wider animate-[pulse_1.5s_0.6s_infinite]">
            QUADS
          </div>

          {/* Scan Ring */}
          <div className="absolute inset-0 rounded-3xl border-2 border-emerald-400/30 animate-spin-slow"></div>
        </div>

        {/* Control Panel */}
        <div className="text-center space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm tracking-wider">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
            <span>SCANNING MUSCLE DENSITY</span>
            <div className="w-20 h-1.5 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full animate-scan-progress"></div>
          </div>
          <div className="text-xs text-slate-400 font-mono uppercase tracking-wider animate-pulse">
            DRAG TO EXPLORE • ZOOM • ROTATE
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
          50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
        }
        @keyframes scan-progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default HologramCanvas;

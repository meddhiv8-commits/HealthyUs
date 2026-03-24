import React from "react";

const FitnessBodyHologram = ({ className = "w-full h-72 lg:h-96" }) => {
  return (
    <div
      className={`${className} rounded-2xl relative overflow-hidden bg-gradient-to-br from-emerald-900/50 to-blue-900/50 border-2 border-emerald-400/60 shadow-2xl shadow-emerald-500/30 backdrop-blur-xl`}
    >
      {/* Full Body Silhouette */}
      <svg viewBox="0 0 300 600" className="w-full h-full">
        {/* Head */}
        <circle
          cx="150"
          cy="60"
          r="35"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          opacity="0.8"
        >
          <animate
            attributeName="opacity"
            values="0.8;1;0.8"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Torso */}
        <path
          d="M 115 95 Q 150 200 185 95 L 185 250 Q 150 280 115 250 Z"
          fill="none"
          stroke="#34d399"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.9"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 150 175; 5 150 175; 0 150 175"
            dur="4s"
            repeatCount="indefinite"
          />
        </path>

        {/* Arms */}
        <path
          d="M 115 120 Q 80 180 90 250"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        >
          <animate
            attributeName="stroke-dasharray"
            values="0,100; 100,0"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M 185 120 Q 220 180 210 250"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        >
          <animate
            attributeName="stroke-dasharray"
            values="0,100; 100,0"
            dur="3s"
            repeatCount="indefinite"
            begin="1s"
          />
        </path>

        {/* Legs */}
        <path
          d="M 130 250 L 125 400 Q 135 450 150 420"
          fill="none"
          stroke="#059669"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.8"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 130 300; -2 130 300; 0 130 300"
            dur="5s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M 170 250 L 175 400 Q 165 450 150 420"
          fill="none"
          stroke="#059669"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.8"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 170 300; 2 170 300; 0 170 300"
            dur="5s"
            repeatCount="indefinite"
            begin="0.5s"
          />
        </path>

        {/* Muscle Groups Highlights */}
        {/* Pecs */}
        <ellipse
          cx="150"
          cy="160"
          rx="25"
          ry="15"
          fill="none"
          stroke="#34d399"
          strokeWidth="2"
          opacity="0.6"
          strokeDasharray="5,5"
        >
          <animate
            attributeName="opacity"
            values="0.6;1;0.6"
            dur="2.5s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-dashoffset"
            values="0;10;0"
            dur="1s"
            repeatCount="indefinite"
          />
        </ellipse>

        {/* Abs */}
        <g opacity="0.7">
          <rect x="135" y="210" width="6" height="20" rx="3" fill="#10b981" />
          <rect x="147" y="205" width="6" height="25" rx="3" fill="#10b981" />
          <rect x="159" y="210" width="6" height="20" rx="3" fill="#10b981" />
        </g>

        {/* Shoulders */}
        <circle cx="105" cy="105" r="8" fill="#34d399" opacity="0.8">
          <animate
            attributeName="r"
            values="8;12;8"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
        <circle cx="195" cy="105" r="8" fill="#34d399" opacity="0.8">
          <animate
            attributeName="r"
            values="8;12;8"
            dur="2s"
            repeatCount="indefinite"
            begin="1s"
          />
        </circle>

        {/* Quads */}
        <path
          d="M 125 380 Q 135 430 145 400"
          fill="none"
          stroke="#059669"
          strokeWidth="3"
          strokeDasharray="8,4"
          opacity="0.9"
        />
        <path
          d="M 175 380 Q 165 430 155 400"
          fill="none"
          stroke="#059669"
          strokeWidth="3"
          strokeDasharray="8,4"
          opacity="0.9"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="0;12;0"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>
      </svg>

      {/* Scan Ring */}
      <div className="absolute inset-0 rounded-2xl border-4 border-emerald-400/40 animate-spin-slow opacity-60"></div>

      {/* Scan Lines */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent animate-scan-vertical opacity-70"></div>

      {/* Control HUD */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-xs font-mono tracking-wider text-emerald-300">
        <div>MUSCLE DENSITY: 87% | LEAN MASS: 82kg</div>
        <div className="text-slate-400 animate-pulse">
          DRAG • ZOOM • INTERACTIVE
        </div>
      </div>

      <style>{`
        @keyframes scan-vertical {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default FitnessBodyHologram;

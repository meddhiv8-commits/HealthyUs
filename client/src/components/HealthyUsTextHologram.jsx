import React, { useRef, useEffect } from "react";

const HealthyUsTextHologram = ({
  className = "w-full h-72 lg:h-96 cursor-grab active:cursor-grabbing",
}) => {
  const containerRef = useRef(null);
  const [rotation, setRotation] = React.useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = React.useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      setRotation({
        x: (y - 0.5) * 20,
        y: (x - 0.5) * -20,
      });
    };

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mousedown", handleMouseDown);
      container.addEventListener("mouseup", handleMouseUp);
      container.addEventListener("mouseleave", handleMouseUp);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mousedown", handleMouseDown);
        container.removeEventListener("mouseup", handleMouseUp);
        container.removeEventListener("mouseleave", handleMouseUp);
      }
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className={`${className} glass-panel p-8 rounded-3xl border-0 relative flex items-center justify-center perspective-1000 hover:!scale-105 transition-all duration-300`}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Multi-layered HEALTHY Text */}
      <div className="text-center relative z-10">
        <div className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-[-2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-glow">
          HEALTHY
        </div>
        <div className="text-5xl md:text-7xl lg:text-9xl xl:text-[10rem] font-black tracking-[0px] mt-[-20px] bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent drop-shadow-glow">
          US
        </div>
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-[4px] h-[4px] bg-emerald-400/70 rounded-full animate-float-particle"
          style={{
            left: `${10 + Math.sin(i) * 40}%`,
            top: `${20 + Math.cos(i * 1.3) * 30}%`,
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${3 + i * 0.1}s`,
          }}
        />
      ))}

      {/* Hologram Scan Lines */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-scan-left-right"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent animate-scan-right-left delay-1000"></div>
        <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-emerald-400/60 to-transparent animate-scan-top-bottom"></div>
        <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-teal-400/60 to-transparent animate-scan-bottom-top delay-1500"></div>
      </div>

      {/* Interactive Glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-transparent to-teal-500/10 backdrop-blur-sm animate-pulse-glow-ring"></div>

      <style>{`
        @keyframes scan-left-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scan-right-left {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes scan-top-bottom {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes scan-bottom-top {
          0% { transform: translateY(100%); }
          100% { transform: translateY(-100%); }
        }
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px) scale(1); opacity: 0.7; }
          50% { transform: translateY(-15px) scale(1.3); opacity: 1; }
        }
        @keyframes pulse-glow-ring {
          0%, 100% { box-shadow: 0 0 20px rgba(16,185,129,0.2); }
          50% { box-shadow: 0 0 40px rgba(16,185,129,0.5); }
        }
        .drop-shadow-glow {
          filter: drop-shadow(0 0 10px rgba(16,185,129,0.6)) drop-shadow(0 0 20px rgba(20,184,166,0.4));
        }
        .perspective-1000 * {
          transform-style: preserve-3d;
        }
        .delay-1000 { animation-delay: 1s; }
        .delay-1500 { animation-delay: 1.5s; }
      `}</style>
    </div>
  );
};

export default HealthyUsTextHologram;

import React from "react";
import { Link } from "react-router-dom";
import HealthyUsTextHologram from "../components/HealthyUsTextHologram";

const Home = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {/* Left: Hologram */}
        <div className="w-full lg:w-1/2 max-w-lg order-2 lg:order-1 glass-panel p-6 rounded-3xl backdrop-blur-xl bg-white/5 border border-emerald-500/20 hover:border-emerald-400/40 hover:shadow-[0_0_30px_theme(colors.emerald.400/0.4)] transition-all duration-700 group cursor-grab lg:hover:scale-105">
          <HealthyUsTextHologram />
          <div className="text-center mt-4">
            <p className="text-emerald-400 font-medium text-sm tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
              3D Logo
            </p>
          </div>
        </div>
        {/* Right: Hero */}
        <div className="w-full lg:w-1/2 text-center lg:text-left glass-panel p-10 rounded-3xl relative overflow-hidden order-1 lg:order-2">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald/5 via-green/5 to-teal/5 -z-10 animate-pulse"></div>
          <div className="w-full flex flex-col items-center lg:items-start mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-wide mb-4 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 bg-clip-text text-transparent drop-shadow-2xl">
              Don't fake the mirror—earn it
              <span className="animate-pulse-glow block mt-2 text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light italic tracking-normal [text-shadow:0_0_20px_rgba(34,197,94,0.8)] hover:animate-heartbeat">
                **Welcome to our revolution**
              </span>
            </h1>
          </div>
          <style>{`
            @keyframes pulse-glow {
              0%, 100% { filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.5)); }
              50% { filter: drop-shadow(0 0 25px rgba(34, 197, 94, 0.9)); }
            }
            @keyframes heartbeat {
              0% { transform: scale(1); }
              14% { transform: scale(1.05); }
              28% { transform: scale(1.025); }
              42% { transform: scale(1.05); }
              70% { transform: scale(1); }
            }
            .group\\/holo:hover .animate-heartbeat {
              animation: heartbeat 1.5s ease-in-out infinite;
            }
          `}</style>
          <p className="text-xl text-gray-300 mb-8 font-light leading-relaxed">
            Access professional workout plans, dynamic nutrition calculators,
            and premium video coaching. Transform your body with science-backed
            guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/register"
              className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] hover:scale-105 transition-all duration-300 hover:from-emerald-600 hover:to-green-700"
            >
              Join Now for Free
            </Link>
            <Link
              to="/vip/subscribe"
              className="px-8 py-3 glass-card text-white rounded-full font-bold text-lg backdrop-blur-sm hover:bg-white/10 hover:shadow-lg transition-all duration-300"
            >
              Explore VIP
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

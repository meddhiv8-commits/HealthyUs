import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="text-center max-w-2xl glass-panel p-10 rounded-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 -z-10"></div>
        <div className="perspective-[1200px] w-full flex flex-col items-center mb-12">
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-display font-black tracking-wide mb-4 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-600 bg-clip-text text-transparent drop-shadow-2xl [text-shadow:0_0_20px_rgba(34,197,94,0.5)] hover:[transform:rotateX(-8deg)_rotateY(5deg)_translateZ(40px)] transition-all duration-700 ease-out hover:scale-105 group">
            Your body deserves shame, not a mirror photo
            <span className="animate-pulse-glow block mt-2 text-3xl lg:text-4xl xl:text-5xl font-light italic tracking-normal [text-shadow:0_0_15px_rgba(59,130,246,0.7)] hover:animate-heartbeat">
              Don’t fake the mirror—earn it
            </span>
          </h1>
        </div>

        <style jsx>{`
          @keyframes pulse-glow {
            0%,
            100% {
              filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.5));
            }
            50% {
              filter: drop-shadow(0 0 20px rgba(34, 197, 94, 0.8));
            }
          }
          @keyframes heartbeat {
            0% {
              transform: scale(1);
            }
            14% {
              transform: scale(1.1);
            }
            28% {
              transform: scale(1.05);
            }
            42% {
              transform: scale(1.1);
            }
            70% {
              transform: scale(1);
            }
          }
          .perspective-[1200px] > * {
            transform-style: preserve-3d;
          }
          .hover\\:animate-heartbeat:hover .animate-heartbeat {
            animation: heartbeat 1.5s ease-in-out infinite;
          }
        `}</style>
        <p className="text-xl text-gray-300 mb-8 font-light">
          Access professional workout plans, dynamic nutrition calculators, and
          premium video coaching.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/register"
            className="px-8 py-3 bg-primary text-white rounded-full font-bold text-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all transform hover:scale-105"
          >
            Join Now for Free
          </Link>
          <Link
            to="/vip/subscribe"
            className="px-8 py-3 glass-card text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all"
          >
            Explore VIP
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

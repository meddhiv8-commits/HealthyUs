import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const VipLounge = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [supplements, setSupplements] = useState([]);
  const [videos, setVideos] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedSupplement, setSelectedSupplement] = useState(null);

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Systems online. What's our primary objective today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setMessages((prev) => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await axios.post(
        "/api/vip/ai-coach",
        { message: userMsg },
        { withCredentials: true },
      );
      setMessages((prev) => [...prev, { sender: "ai", text: res.data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Error connecting to AI relays. Try again later.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  useEffect(() => {
    if (userInfo && (userInfo.tier === "VIP" || userInfo.role === "Admin")) {
      const fetchVipData = async () => {
        try {
          const supRes = await axios.get("/api/vip/supplements", {
            withCredentials: true,
          });
          const vidRes = await axios.get("/api/vip/videos", {
            withCredentials: true,
          });
          const progRes = await axios.get("/api/vip/programs", {
            withCredentials: true,
          });
          setSupplements(supRes.data.supplements || []);
          setVideos(vidRes.data || []);
          setPrograms(progRes.data.programs || []);
        } catch (err) {
          console.error("Failed to fetch VIP data:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchVipData();
    } else {
      setLoading(false);
    }
  }, [userInfo]);

  if (!userInfo || (userInfo.tier !== "VIP" && userInfo.role !== "Admin")) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center">
        <div className="glass-panel p-10 max-w-lg rounded-3xl border border-yellow-500/30 shadow-[0_0_50px_rgba(234,179,8,0.15)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-600"></div>
          <h2 className="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500 mb-4">
            Elite Access Locked
          </h2>
          <p className="text-gray-300 mb-4 font-medium text-lg">
            Your current Free Tier is active.
          </p>
          <p className="text-sm text-gray-400 mb-8 leading-relaxed">
            Upgrade to our VIP Tier to unlock cutting-edge interactive coaching,
            dynamic biomechanics seminars, and meticulously formulated
            supplement stacks curated by advanced algorithms.
          </p>
          <button
            onClick={() => navigate("/vip/subscribe")}
            className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold rounded-lg shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:scale-105 transition-all w-full"
          >
            Unlock VIP Status Now
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <span className="text-yellow-500 text-xl animate-pulse font-bold tracking-widest">
          Constructing Premium Environment...
        </span>
      </div>
    );
  }

  return (
    <div className="flex-1 container mx-auto p-6 max-w-6xl overflow-y-auto">
      {/* Elite Header */}
      <header className="mb-12 text-center mt-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-yellow-500/10 blur-[100px] rounded-full point-events-none"></div>
        <h1 className="text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 tracking-tight drop-shadow-lg">
          VIP Elite Lounge
        </h1>
        <p className="text-amber-100/70 mt-3 font-medium text-lg">
          Welcome back, {userInfo.name}. Your dedicated performance resources
          await.
        </p>
      </header>

      <div className="space-y-16">
        {/* Supplements Section - Premium Styling */}
        <section>
          <div className="flex items-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent flex-1"></div>
            <h2 className="text-3xl font-display font-bold px-6 text-white flex items-center">
              <span className="text-yellow-500 mr-3 text-2xl">💊</span>{" "}
              Supplements
            </h2>
            <div className="h-px bg-gradient-to-r from-yellow-500/50 via-yellow-500/50 to-transparent flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {supplements.map((sup, idx) => (
              <div
                key={idx}
                className="group relative bg-darkSurface/60 backdrop-blur-xl border border-yellow-500/20 p-6 rounded-2xl hover:border-yellow-500/60 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(234,179,8,0.15)] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
                <h4 className="font-bold text-xl mb-2 text-white group-hover:text-yellow-400 transition-colors">
                  {sup.name}
                </h4>
                <p className="text-xs text-yellow-300 mb-2 font-medium">
                  Dosage: {sup.dosage}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {sup.benefit}
                </p>
                <button
                  onClick={() => setSelectedSupplement(sup)}
                  className="text-sm font-bold text-yellow-500 hover:text-white transition-colors"
                >
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Supplement Detail Modal */}
        {selectedSupplement && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-panel rounded-2xl border border-yellow-500/30 max-w-2xl w-full p-8 relative animate-in fade-in zoom-in duration-300">
              <button
                onClick={() => setSelectedSupplement(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>

              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500 mb-2">
                {selectedSupplement.name}
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wide mb-2">
                    Recommended Dosage
                  </h3>
                  <p className="text-lg text-gray-200 bg-darkSurface/50 p-4 rounded-lg border border-yellow-500/20">
                    {selectedSupplement.dosage}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wide mb-2">
                    Primary Benefit
                  </h3>
                  <p className="text-lg text-gray-200">
                    {selectedSupplement.benefit}
                  </p>
                </div>

                <div className="bg-darkSurface/50 border border-yellow-500/20 rounded-lg p-6">
                  <h3 className="text-sm font-semibold text-yellow-400 uppercase tracking-wide mb-3">
                    Science Behind It
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedSupplement.name === "Creatine Monohydrate" &&
                      "Creatine increases phosphocreatine stores in muscles, enabling more ATP production during high-intensity exercise. Proven to increase strength and muscle mass by 5-15% over 4-6 weeks with progressive training."}
                    {selectedSupplement.name === "Whey Protein Isolate" &&
                      "Fast-digesting protein with high BCAA content, triggering rapid muscle protein synthesis. Ideal post-workout for glycine transporter saturation and leucine-mediated mTOR activation."}
                    {selectedSupplement.name === "L-Carnitine" &&
                      "Facilitates fatty acid oxidation in mitochondria, enhancing metabolic rate and fat mobilization. Effective for fat loss protocols with 2-4g daily supplementation."}
                    {selectedSupplement.name === "Omega-3 Fish Oil" &&
                      "Reduces inflammation, improves joint mobility, and supports cardiovascular health. EPA/DHA ratio enhances muscular blood flow and recovery efficiency."}
                    {selectedSupplement.name === "Multivitamin" &&
                      "Fills micronutrient gaps in diet, optimizing enzymatic function and hormonal balance. Critical for athletes who deplete micronutrient stores through intense training."}
                    {selectedSupplement.name === "Vitamin D3" &&
                      "Regulates testosterone production and calcium absorption. Deficiency decreases strength performance by up to 20%. 2000-4000 IU daily maintains optimal hormonal status."}
                    {selectedSupplement.name === "Mass Gainer (High-Cal)" &&
                      "Calorie-dense formula supporting a surplus for muscle hypertrophy. 1000-1500 calories per serving facilitates exponential gains in muscle mass and strength."}
                    {selectedSupplement.name === "Beta-Alanine" &&
                      "Increases carnosine in muscles, buffering lactic acid accumulation. Improves muscular endurance by 2-3% and delays fatigue during 1-4 minute efforts."}
                    {selectedSupplement.name === "Green Tea Extract" &&
                      "EGCG and caffeine synergistically increase thermogenesis and fat oxidation. Enhances metabolic rate by 3-4% without stimulating cortisol excessively."}
                    {selectedSupplement.name === "CLA" &&
                      "Shifts body composition by promoting lipolysis and inhibiting lipogenesis. 3-6g daily reduces fat mass while preserving lean tissue during cutting phases."}
                    {selectedSupplement.name === "Whey Protein Blend" &&
                      "Combination of fast and slow-digesting proteins for sustained amino acid delivery. Optimal for maintenance phases and steady muscle protein synthesis throughout the day."}
                    {selectedSupplement.name === "Zinc & Magnesium" &&
                      "Zinc enhances testosterone production; magnesium improves sleep quality and neuromuscular recovery. Take in evening for optimal hormonal and recovery benefits."}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedSupplement(null)}
                  className="w-full py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-black font-bold rounded-lg hover:shadow-lg transition-all"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Programs Section */}
        <section>
          <div className="flex items-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent flex-1"></div>
            <h2 className="text-3xl font-display font-bold px-6 text-white flex items-center">
              <span className="text-purple-400 mr-3 text-2xl">📋</span> Elite
              Programs
            </h2>
            <div className="h-px bg-gradient-to-r from-purple-500/50 via-purple-500/50 to-transparent flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.slice(0, 6).map((program) => (
              <div
                key={program.id}
                className="group relative bg-darkSurface/60 backdrop-blur-xl border border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/60 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                onClick={() =>
                  window.open(
                    `https://google.com/search?q=${encodeURIComponent(program.name)}`,
                    "_blank",
                  )
                }
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full -z-10 group-hover:scale-150 transition-transform"></div>
                <h3 className="font-bold text-2xl mb-3 text-white group-hover:text-purple-400 transition-colors line-clamp-1">
                  {program.name}
                </h3>
                <div className="space-y-1 mb-4">
                  <p className="text-xs text-purple-300 font-medium">
                    {program.duration} • {program.frequency}
                  </p>
                  <p className="text-sm text-gray-400">{program.focus}</p>
                </div>
                <div className="text-xs text-gray-500 mb-3 space-y-1 max-h-20 overflow-hidden">
                  <p>
                    <span className="font-bold text-purple-400">RIR:</span>{" "}
                    {program.rir}
                  </p>
                  <p>
                    <span className="font-bold text-purple-400">
                      Progression:
                    </span>{" "}
                    {program.progression}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full">
                    {program.volume}
                  </span>
                  <span className="text-purple-400 font-bold group-hover:text-white">
                    View Details →
                  </span>
                </div>
              </div>
            ))}
            {programs.length > 6 && (
              <div className="col-span-full text-center p-12 border-2 border-dashed border-purple-500/30 rounded-2xl bg-purple-500/5 hover:bg-purple-500/10 transition-colors">
                <h3 className="text-2xl font-bold text-purple-400 mb-2">
                  +{programs.length - 6} More Programs
                </h3>
                <p className="text-gray-500 mb-4">
                  Advanced protocols available
                </p>
                <span className="text-xs text-gray-400">
                  Backend API ready - fetch /programs
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Exclusive Video Library Section */}
        <section>
          <div className="flex items-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent flex-1"></div>
            <h2 className="text-3xl font-display font-bold px-6 text-white flex items-center">
              <span className="text-cyan-400 mr-3 text-2xl">📽️</span> Elite
              Masterclasses
            </h2>
            <div className="h-px bg-gradient-to-r from-cyan-500/50 via-cyan-500/50 to-transparent flex-1"></div>
          </div>

          {/* Active Video Player */}
          {activeVideo ? (
            <div className="mb-10 w-full max-w-4xl mx-auto border border-cyan-500/30 rounded-3xl bg-black/40 shadow-[0_0_40px_rgba(6,182,212,0.15)] p-2 overflow-hidden">
              <div className="relative pt-[56.25%] rounded-2xl overflow-hidden bg-black">
                <iframe
                  src={activeVideo.url + "?autoplay=1"}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full"
                />
              </div>
              <div className="p-6 flex justify-between items-center bg-darkSurface/80">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {activeVideo.title}
                  </h3>
                  <div className="flex gap-4 text-sm font-medium">
                    <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full">
                      {activeVideo.category}
                    </span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
                      {activeVideo.level}
                    </span>
                    <span className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full">
                      Length: {activeVideo.duration}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-6 py-3 bg-red-500/20 text-red-400 hover:bg-red-500/40 rounded-lg font-bold transition-colors"
                >
                  Close Player
                </button>
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                className="group cursor-pointer bg-darkSurface/40 border border-gray-700/50 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_5px_20px_rgba(6,182,212,0.2)] transition-all"
              >
                <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFoiIHN0cm9rZT0iIzIyMiIHN0cm9rZS13aWR0aD0iMSI+PC9wYXRoPjwvc3ZnPg==')]"></div>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 group-hover:to-black/60 transition-colors"></div>
                  <div className="w-16 h-16 rounded-full bg-cyan-500/20 backdrop-blur border border-cyan-400/50 flex items-center justify-center text-cyan-400 z-10 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all ml-1">
                    <svg
                      className="w-8 h-8"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M4 4l12 6-12 6z"></path>
                    </svg>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 font-mono text-xs font-bold px-2 py-1 rounded text-white z-10 border border-gray-700">
                    {vid.duration}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-xl mb-2 text-white group-hover:text-cyan-400 line-clamp-1">
                    {vid.title}
                  </h4>
                  <div className="flex gap-2">
                    <p className="text-xs font-medium text-cyan-400 bg-cyan-500/20 px-2 py-1 rounded">
                      {vid.category}
                    </p>
                    <p className="text-xs font-medium text-green-400 bg-green-500/20 px-2 py-1 rounded">
                      {vid.level}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 1-on-1 Consult Component */}
        <section className="mt-16 relative overflow-hidden rounded-3xl border border-gray-700">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-darkSurface z-0"></div>
          {chatOpen ? (
            <div className="relative z-10 p-6 md:p-10 flex flex-col h-[500px]">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
                <h3 className="text-2xl font-bold text-white flex items-center">
                  <span className="w-3 h-3 rounded-full bg-green-400 mr-3 animate-pulse"></span>
                  Elite AI Diagnostics
                </h3>
                <button
                  onClick={() => setChatOpen(false)}
                  className="text-gray-400 hover:text-white font-bold p-2"
                >
                  ✕ Close
                </button>
              </div>

              <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-3 custom-scrollbar">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${m.sender === "user" ? "bg-cyan-600/80 text-white rounded-br-sm" : "bg-darkSurface border border-gray-600 text-gray-200 rounded-bl-sm"}`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-darkSurface border border-gray-600 text-gray-400 p-4 rounded-2xl rounded-bl-sm flex space-x-2">
                      <span className="animate-bounce">●</span>
                      <span className="animate-bounce delay-100">●</span>
                      <span className="animate-bounce delay-200">●</span>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about macros, sleep, squats, motivation..."
                  className="flex-1 bg-black/50 border border-gray-600 rounded-xl p-4 text-white focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  disabled={chatLoading}
                  className="px-6 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-colors disabled:opacity-50"
                >
                  Send Vector
                </button>
              </form>
            </div>
          ) : (
            <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between">
              <div className="max-w-xl text-center md:text-left mb-8 md:mb-0">
                <h3 className="text-3xl font-display font-bold text-white mb-3 flex items-center justify-center md:justify-start">
                  <span className="text-cyan-400 mr-3 text-2xl">🧠</span> AI
                  Deep-Coaching Consults
                </h3>
                <p className="text-gray-400 text-lg">
                  Integrate directly with our Elite AI Agent to analyze your
                  macro trajectories, form mechanics, and establish unshakeable
                  discipline vectors.
                </p>
              </div>
              <button
                onClick={() => setChatOpen(true)}
                className="px-8 py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                Initialize Neural Link
              </button>
            </div>
          )}
        </section>
      </div>

      <div className="h-20"></div>
    </div>
  );
};

export default VipLounge;

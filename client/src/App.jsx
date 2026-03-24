import React from "react";
import { Routes, Route } from "react-router-dom";
import ThreeBackground from "./components/layout/ThreeBackground";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import VipLounge from "./pages/VipLounge";
import VipSubscription from "./pages/VipSubscription";
import Community from "./pages/Community";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
  return (
    <div className="min-h-screen text-white relative flex flex-col">
      {/* Fixed 3D Background - fixed position to prevent layout block */}
      <ThreeBackground />

      {/* Main App Content */}
      <div className="z-10 flex flex-col flex-1 relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900 p-8">
        <Navbar />

        <main className="flex-1 flex flex-col h-full overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vip" element={<VipLounge />} />
            <Route path="/vip/subscribe" element={<VipSubscription />} />
            <Route path="/community" element={<Community />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;

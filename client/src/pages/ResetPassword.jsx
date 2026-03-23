import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) {
      setMessage("No reset token found");
    }
  }, [searchParams]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post("/api/auth/reset-password", {
        token: searchParams.get("token"),
        password: newPassword,
      });
      setMessage(res.data.message);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  if (message && !loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="glass-panel p-8 rounded-2xl w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4 text-green-400">{message}</h2>
          <p>Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="glass-panel p-8 rounded-2xl w-full max-w-md relative overflow-hidden shadow-2xl">
        <h2 className="text-3xl font-display font-bold mb-2 text-center text-primary-light">
          Reset Password
        </h2>
        <p className="text-gray-400 text-center mb-8">
          Enter your new password below.
        </p>
        {message && (
          <div className="bg-yellow-500/20 text-yellow-400 p-3 rounded mb-4 text-sm font-medium border border-yellow-500/30">
            {message}
          </div>
        )}

        <form onSubmit={submitHandler} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-primary/30 transition-shadow disabled:opacity-50"
          >
            {loading ? "Reset..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;

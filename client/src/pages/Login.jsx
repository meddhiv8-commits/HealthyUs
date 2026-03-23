import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      console.log("a")
      const res = await axios.post("/api/auth/login", { email, password });
      console.log(res)
      dispatch(setCredentials({ ...res.data }));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="glass-panel p-8 rounded-2xl w-full max-w-md relative overflow-hidden shadow-2xl">
        <h2 className="text-3xl font-display font-bold mb-2 text-center">
          Welcome Back
        </h2>
        <p className="text-gray-400 text-center mb-8">
          Access your personalized health dashboard.
        </p>
        {error && (
          <div className="bg-red-500/20 text-red-500 p-3 rounded mb-4 text-sm font-medium border border-red-500/30">
            {error}
          </div>
        )}

        <form onSubmit={submitHandler} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-primary/30 transition-shadow"
          >
            Sign In
          </button>
        </form>

        <div className="flex justify-between items-center mt-4">
          <Link
            to="/register"
            className="text-primary hover:underline text-sm font-medium"
          >
            Create account
          </Link>
          <Link
            to="/forgot-password"
            className="text-primary hover:underline text-sm font-medium"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import axios from "axios";

const Profile = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [photo, setPhoto] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"

  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name || "");
      setPhone(userInfo.phone || "");
      setPhoto(userInfo.photo || "");
    }
  }, [userInfo]);

  // Fetch fresh profile data on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/api/users/profile", {
          withCredentials: true,
        });
        setName(res.data.name || "");
        setPhone(res.data.phone || "");
        setPhoto(res.data.photo || "");
      } catch (err) {
        console.error("Failed to fetch profile");
      }
    };
    fetchProfile();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setMessageType("");
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      if (photo && photo.size > 0) formData.append("photo", photo);

      const res = await axios.put("/api/users/Profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      dispatch(setCredentials(res.data));
      setMessage("Profile updated successfully!");
      setMessageType("success");
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || "Update failed");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
    if (message) {
      setTimeout(() => setMessage(""), 5000);
    }
  };

  const avatarSrc = photo
    ? `http://localhost:5000${photo}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "User")}&background=2563eb&color=fff&size=128`;

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="glass-panel p-8 rounded-2xl w-full max-w-md relative overflow-hidden shadow-2xl">
        <h2 className="text-3xl font-display font-bold mb-2 text-center text-primary-light">
          Profile Settings
        </h2>
        <p className="text-gray-400 text-center mb-8">
          Update your personal information.
        </p>
        {message && (
          <div
            className={`p-3 rounded mb-4 text-sm font-medium border animate-in fade-in duration-200 ${
              messageType === "success"
                ? "bg-green-500/20 text-green-400 border-green-500/30"
                : "bg-red-500/20 text-red-400 border-red-500/30"
            }`}
          >
            {message}
          </div>
        )}

        <div className="flex flex-col items-center mb-8">
          <img
            src={avatarSrc}
            alt="Avatar"
            className="w-24 h-24 rounded-full border-4 border-primary shadow-lg mb-4 object-cover"
          />
          <p className="text-gray-300 font-medium">{userInfo?.email}</p>
        </div>

        <form onSubmit={submitHandler} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Phone Number (optional)
            </label>
            <input
              type="tel"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              placeholder="+1 (555) 123-4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Profile Photo
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full bg-darkSurface/50 border border-gray-600 rounded-lg p-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary-dark"
              onChange={(e) => setPhoto(e.target.files?.[0] || null)}
            />
            {photo && photo.size > 0 && (
              <p className="text-xs text-gray-400 mt-1">
                Selected: {photo.name}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-lg shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;

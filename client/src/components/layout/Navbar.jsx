import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/authSlice";

const Navbar = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="p-6 glass-panel flex justify-between items-center sticky top-0 z-50">
      <Link
        to="/"
        className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary-light"
      >
        Healthy Us
      </Link>
      <nav className="flex space-x-6 items-center">
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        {userInfo ? (
          <>
            <Link
              to="/dashboard"
              className="hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            {userInfo.tier === "VIP" && (
              <Link
                to="/vip"
                className="hover:text-accent font-bold transition-colors"
              >
                VIP Lounge
              </Link>
            )}
            {userInfo.tier === "Free" && (
              <Link
                to="/vip/subscribe"
                className="hover:text-accent font-bold transition-colors"
              >
                Get VIP
              </Link>
            )}
            <Link
              to="/community"
              className="hover:text-primary transition-colors"
            >
              Community
            </Link>
            {userInfo.role === "Admin" && (
              <Link
                to="/admin"
                className="hover:text-secondary font-bold transition-colors"
              >
                Admin Panel
              </Link>
            )}
            <Link
              to="/profile"
              className="flex items-center gap-2 hover:text-primary transition-colors p-1 rounded"
            >
              <img
                src={
                  userInfo?.photo
                    ? `http://localhost:5000${userInfo.photo}`
                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(userInfo?.name || "User")} &background=2563eb&color=fff&size=32`
                }
                alt="Avatar"
                className="w-8 h-8 rounded-full object-cover border-2 border-gray-600"
              />
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-gray-500 text-gray-300 rounded hover:bg-gray-800 transition-all font-medium"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-primary transition-colors">
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded hover:opacity-90 transition-all font-medium shadow-md"
            >
              Sign Up Let's Go
            </Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

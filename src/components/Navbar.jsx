// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 shadow-2xl fixed w-full z-50 top-0 left-0 backdrop-blur-lg border-b border-blue-500/20">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo with Enhanced Design */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300 shadow-lg">
            <div className="w-8 h-8 bg-gradient-to-br from-white to-blue-100 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-blue-600 font-bold text-lg">F</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-100 transition-colors">
              Faculty<span className="text-blue-200">App</span>
            </h1>
            <p className="text-xs text-blue-200 -mt-1 opacity-80">
              Management System
            </p>
          </div>
        </Link>

        {/* Desktop Nav Links with Enhanced Styling */}
        <ul className="hidden md:flex space-x-2 text-white font-medium">
          <li>
            <Link
              to="/"
              className="px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">Home</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </li>
          <li>
            <Link
              to="/users"
              className="px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">Users</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </li>
          <li>
            <Link
              to="/sessions"
              className="px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">Sessions</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </li>
          <li>
            <Link
              to="/reports"
              className="px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:scale-105 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">Reports</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </li>
        </ul>

        {/* Enhanced Right Side Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4">
              {/* User Info Display */}
              <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/20">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-sm font-semibold">
                        {(user?.displayName || user?.email || "U")
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-white">
                      {user?.displayName || "Admin"}
                    </p>
                    <p className="text-xs text-blue-200">
                      {user?.email?.slice(0, 15) || "admin@faculty.com"}...
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-gradient-to-r from-white to-blue-50 text-blue-600 px-6 py-3 rounded-xl hover:from-blue-50 hover:to-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 font-semibold"
            >
              Login
            </Link>
          )}
        </div>

        {/* Enhanced Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:bg-white/20 p-3 rounded-xl transition-all duration-300 backdrop-blur-sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              className="w-6 h-6 transform rotate-180 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Enhanced Mobile Nav Links */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-blue-800/95 to-indigo-800/95 backdrop-blur-xl border-t border-blue-500/30 shadow-2xl">
          <div className="container mx-auto px-6 py-6">
            {/* Mobile User Info */}
            {user && (
              <div className="bg-white/10 rounded-2xl p-4 mb-6 backdrop-blur-sm border border-white/20">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-lg font-bold">
                        {(user?.displayName || user?.email || "U")
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">
                      {user?.displayName || "Admin User"}
                    </p>
                    <p className="text-sm text-blue-200">
                      {user?.email || "admin@faculty.com"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <ul className="flex flex-col space-y-3 text-white font-medium">
              <li>
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/30 hover:shadow-lg"
                >
                  🏠 Home
                </Link>
              </li>
              <li>
                <Link
                  to="/users"
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/30 hover:shadow-lg"
                >
                  👥 Users
                </Link>
              </li>
              <li>
                <Link
                  to="/sessions"
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/30 hover:shadow-lg"
                >
                  📅 Sessions
                </Link>
              </li>
              <li>
                <Link
                  to="/reports"
                  onClick={() => setIsOpen(false)}
                  className="block px-6 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/30 hover:shadow-lg"
                >
                  📊 Reports
                </Link>
              </li>
              <li className="pt-4 border-t border-white/20">
                {user ? (
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="w-full text-left bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg font-semibold"
                  >
                    🚪 Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block bg-gradient-to-r from-white to-blue-50 text-blue-600 px-6 py-4 rounded-xl hover:from-blue-50 hover:to-white transition-all duration-300 shadow-lg font-semibold text-center"
                  >
                    🔑 Login
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

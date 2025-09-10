// src/layouts/DashboardLayout.jsx
import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { Home as HomeIcon, Users, Calendar, BarChart3 } from "lucide-react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-gradient-to-b from-indigo-700 to-blue-800 text-white shadow-xl">
        <div className="p-6 text-center border-b border-indigo-600">
          <h2 className="text-2xl font-bold">FacultyApp</h2>
          <p className="text-sm text-indigo-200">Management System</p>
        </div>
        <nav className="flex-1 p-6 space-y-4">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-600 transition"
          >
            <HomeIcon className="w-5 h-5" /> Home
          </Link>
          <Link
            to="/users"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-600 transition"
          >
            <Users className="w-5 h-5" /> Users
          </Link>
          <Link
            to="/sessions"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-600 transition"
          >
            <Calendar className="w-5 h-5" /> Sessions
          </Link>
          <Link
            to="/reports"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-600 transition"
          >
            <BarChart3 className="w-5 h-5" /> Reports
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="pt-20 px-6 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;

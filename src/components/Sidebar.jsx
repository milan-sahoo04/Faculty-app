// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white shadow-lg p-6 fixed top-0 left-0">
      <h2 className="text-2xl font-bold text-blue-600 mb-8">FacultyApp</h2>
      <nav className="flex flex-col gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `p-2 rounded-lg font-medium ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) =>
            `p-2 rounded-lg font-medium ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          Users
        </NavLink>
        <NavLink
          to="/sessions"
          className={({ isActive }) =>
            `p-2 rounded-lg font-medium ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          Sessions
        </NavLink>
        <NavLink
          to="/reports"
          className={({ isActive }) =>
            `p-2 rounded-lg font-medium ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          Reports
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;

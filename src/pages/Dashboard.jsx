import React from "react";
import { useAuth } from "../hooks/useAuth";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="pt-20 px-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      {/* User Info */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">
          Welcome, {user?.email || "Faculty Member"} 👋
        </h2>
        <p className="text-gray-600">
          Here you can quickly access stats, users, and sessions.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">👥 Users</h3>
          <p className="text-3xl font-bold">120</p>
        </div>
        <div className="bg-indigo-500 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">📅 Sessions</h3>
          <p className="text-3xl font-bold">32</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold mb-2">📊 Reports</h3>
          <p className="text-3xl font-bold">15</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto text-center py-16 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Welcome to <span className="text-blue-600">FacultyApp</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          A smart way to manage{" "}
          <span className="font-semibold">users, sessions, and reports</span>.
          FacultyApp helps you onboard, track, and report everything in one
          place.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/users"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            Manage Users
          </Link>
          <Link
            to="/sessions"
            className="bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-600 transition shadow-md"
          >
            View Sessions
          </Link>
          <Link
            to="/reports"
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition shadow-md"
          >
            Check Reports
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container mx-auto py-12 px-6 grid gap-8 md:grid-cols-3">
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
          <div className="text-blue-600 text-5xl mb-4">👥</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            User Management
          </h3>
          <p className="text-gray-600">
            Onboard, verify, and manage faculty members with Aadhaar and email
            verification.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
          <div className="text-indigo-500 text-5xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Session Tracking
          </h3>
          <p className="text-gray-600">
            Create, monitor, and update academic sessions in real-time with
            secure records.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
          <div className="text-green-500 text-5xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Reports & Insights
          </h3>
          <p className="text-gray-600">
            Generate structured reports to analyze performance and
            decision-making.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-12 py-6 text-center text-gray-600">
        <p>
          © {new Date().getFullYear()} FacultyApp. Built with ❤️ for smarter
          faculty management.
        </p>
      </footer>
    </div>
  );
};

export default Home;

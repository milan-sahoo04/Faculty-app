// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500 text-white">
        <div className="container mx-auto text-center py-24 px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Welcome to <span className="text-emerald-300">FacultyApp</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto mb-10">
            A smart platform to manage{" "}
            <span className="font-semibold">users, sessions, and reports</span>.
            FacultyApp helps you onboard, track, and analyze everything in one
            place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to="/users"
              className="bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1"
            >
              Manage Users
            </Link>
            <Link
              to="/sessions"
              className="bg-emerald-400 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-emerald-500 transition transform hover:-translate-y-1"
            >
              View Sessions
            </Link>
            <Link
              to="/reports"
              className="bg-sky-400 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-sky-500 transition transform hover:-translate-y-1"
            >
              Check Reports
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto py-20 px-6 grid gap-12 md:grid-cols-3">
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition transform hover:-translate-y-2">
          <div className="text-indigo-600 text-6xl mb-4">👥</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            User Management
          </h3>
          <p className="text-gray-600">
            Onboard, verify, and manage faculty members with Aadhaar and email
            verification.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition transform hover:-translate-y-2">
          <div className="text-emerald-500 text-6xl mb-4">📅</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            Session Tracking
          </h3>
          <p className="text-gray-600">
            Create, monitor, and update academic sessions in real-time with
            secure records.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition transform hover:-translate-y-2">
          <div className="text-sky-500 text-6xl mb-4">📊</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            Reports & Insights
          </h3>
          <p className="text-gray-600">
            Generate structured reports to analyze performance and assist in
            decision-making.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto text-center text-sm">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-indigo-400 font-semibold">FacultyApp</span>.
            Built with ❤️ for smarter faculty management.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

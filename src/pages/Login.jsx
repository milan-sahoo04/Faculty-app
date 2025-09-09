// src/pages/Login.jsx
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithGoogle();
      navigate("/");
    } catch (err) {
      setError(err.message || "Google login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-center mb-6">
          Faculty App Login
        </h2>

        {error && <div className="text-red-600 mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Log in
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={handleGoogle}
            className="inline-flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="inline-block"
            >
              <path
                fill="#EA4335"
                d="M21.35 11.1h-9.18v2.79h5.26c-.23 1.52-1.26 3.02-3.52 3.02A6.76 6.76 0 0 1 6 12a6.76 6.76 0 0 1 6.98-6.76c1.9 0 3.3.8 4.29 1.48l2.37-2.28C19.12 2.02 17.17 1 13 1 6.48 1 1 6.48 1 13s5.48 12 12 12c6.2 0 11.44-4.26 11.44-11.44 0-.79-.08-1.36-.09-1.46z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>

        <p className="mt-4 text-sm text-gray-600 text-center">
          To test quickly, add a user in Firebase Console → Authentication →
          Users → Add user.
        </p>
      </div>
    </div>
  );
}

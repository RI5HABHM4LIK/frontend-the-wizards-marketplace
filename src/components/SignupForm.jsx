"use client";
import { useState } from "react";
import api from "../lib/axios";

export default function SignupForm({ onSuccess }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/register", form, {
        withCredentials: true,
      });
      onSuccess?.(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-center text-orange-600">
        Create Account
      </h2>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={form.firstName}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                   bg-white text-black 
                   focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      />
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={form.lastName}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                   bg-white text-black 
                   focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                   bg-white text-black 
                   focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                   bg-white text-black 
                   focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg shadow-md transition"
      >
        {loading ? "Signing up..." : "Signup"}
      </button>
    </form>
  );
}

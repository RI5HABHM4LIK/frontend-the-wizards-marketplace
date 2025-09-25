"use client";

import { useState } from "react";
import api from "../lib/axios";

export default function ProfileForm({ user, onCancel, onUpdate }) {
  const [form, setForm] = useState({
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    email: user.email || "",
    password: "",
    shippingAddress: {
      fullName: user.shippingAddress?.fullName || "",
      address: user.shippingAddress?.address || "",
      city: user.shippingAddress?.city || "",
      postalCode: user.shippingAddress?.postalCode || "",
      country: user.shippingAddress?.country || "",
    },
  });
  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleShippingChange = (e) =>
    setForm({
      ...form,
      shippingAddress: {
        ...form.shippingAddress,
        [e.target.name]: e.target.value,
      },
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("firstName", form.firstName);
      formData.append("lastName", form.lastName);
      formData.append("email", form.email);
      if (form.password) formData.append("password", form.password);
      formData.append("shippingAddress", JSON.stringify(form.shippingAddress));
      if (profilePic) formData.append("profilePic", profilePic);

      const res = await api.put("/auth/profile", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Profile updated successfully!");
      onUpdate(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white shadow-md rounded-xl p-6"
    >
      {message && <p className="text-center text-green-600">{message}</p>}

      {/* Profile Pic */}
      <div>
        <label className="block font-semibold mb-2">Profile Picture</label>
        <div className="flex items-center gap-4">
          {/* Hidden File Input */}
          <input
            id="profilePicInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setProfilePic(e.target.files[0])}
          />

          {/* Styled Button */}
          <button
            type="button"
            onClick={() => document.getElementById("profilePicInput").click()}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow"
          >
            Upload Picture
          </button>

          {/* Preview Name */}
          {profilePic && (
            <span className="text-sm text-gray-600">{profilePic.name}</span>
          )}
        </div>
      </div>

      {/* Basic Info */}
      <div>
        <h3 className="text-lg font-semibold text-purple-700 mb-3">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
          />
        </div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg mt-3"
        />
        <input
          type="password"
          name="password"
          placeholder="New Password (leave blank to keep old)"
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg mt-3"
        />
      </div>

      {/* Shipping Address */}
      <div>
        <h3 className="text-lg font-semibold text-purple-700 mb-3">
          Shipping Address
        </h3>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.shippingAddress.fullName}
          onChange={handleShippingChange}
          className="w-full px-4 py-2 border rounded-lg mb-2"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.shippingAddress.address}
          onChange={handleShippingChange}
          className="w-full px-4 py-2 border rounded-lg mb-2"
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.shippingAddress.city}
          onChange={handleShippingChange}
          className="w-full px-4 py-2 border rounded-lg mb-2"
        />
        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          value={form.shippingAddress.postalCode}
          onChange={handleShippingChange}
          className="w-full px-4 py-2 border rounded-lg mb-2"
        />
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={form.shippingAddress.country}
          onChange={handleShippingChange}
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg shadow-md transition"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-2 px-4 rounded-lg shadow-md transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

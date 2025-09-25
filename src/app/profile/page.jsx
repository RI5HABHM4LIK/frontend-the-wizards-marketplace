"use client";

import { useEffect, useState } from "react";
import api from "../../lib/axios";
import ProfileForm from "../../components/ProfileForm";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/auth/profile", { withCredentials: true });
        setUser(res.data);
      } catch (err) {
        setError("Failed to load profile. Please login.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-purple-800 mb-8 text-center">
        My Profile
      </h1>

      {!editMode && user && (
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          {/* Profile Picture */}
          <div className="flex justify-center">
            <img
              src={user.profilePic || "/default-avatar.png"}
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-purple-500 object-cover"
            />
          </div>

          {/* Name & Email */}
          <h2 className="text-2xl font-bold mt-4">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-gray-600">{user.email}</p>

          {/* Shipping Details */}
          <div className="mt-6 text-left">
            <h3 className="text-lg font-semibold text-purple-700 mb-2">
              Shipping Details
            </h3>
            {user.shippingAddress ? (
              <div className="bg-gray-50 rounded-lg p-4 space-y-1">
                <p>
                  <span className="font-medium">Full Name:</span>{" "}
                  {user.shippingAddress.fullName}
                </p>
                <p>
                  <span className="font-medium">Address:</span>{" "}
                  {user.shippingAddress.address}
                </p>
                <p>
                  <span className="font-medium">City:</span>{" "}
                  {user.shippingAddress.city}
                </p>
                <p>
                  <span className="font-medium">Postal Code:</span>{" "}
                  {user.shippingAddress.postalCode}
                </p>
                <p>
                  <span className="font-medium">Country:</span>{" "}
                  {user.shippingAddress.country}
                </p>
              </div>
            ) : (
              <p className="text-gray-500">No shipping details added yet.</p>
            )}
          </div>

          {/* Edit Button */}
          <button
            onClick={() => setEditMode(true)}
            className="mt-6 px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg shadow"
          >
            Edit Profile
          </button>
        </div>
      )}

      {/* Edit Form */}
      {editMode && (
        <ProfileForm
          user={user}
          onCancel={() => setEditMode(false)}
          onUpdate={(updatedUser) => {
            setUser(updatedUser);
            setEditMode(false);
          }}
        />
      )}
    </div>
  );
}

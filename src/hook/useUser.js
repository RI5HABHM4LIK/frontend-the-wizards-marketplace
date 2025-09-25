// useUser.js
import { useEffect, useState, useCallback } from "react";
import api from "../lib/axios";

export const useUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ reusable fetchUser function
  const fetchUser = useCallback(async () => {
    try {
      const res = await api.get("/auth/profile", { withCredentials: true });
      setUser(res.data);
    } catch (err) {
      if (err.response && err.response.status === 401) {
      } else {
        console.error("Failed to fetch user:", err); // only log unexpected errors
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, loading, fetchUser, setUser };
};

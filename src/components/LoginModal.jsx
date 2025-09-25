"use client";
import AuthModal from "./AuthModal";
import LoginForm from "./LoginForm";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/hook/useUser";

export default function LoginModal({ onClose, setUser }) {
  const { fetchCart } = useCart();
  const { fetchUser } = useUser();
  return (
    <AuthModal isOpen={true} onClose={onClose}>
      <LoginForm
        onSuccess={(userData) => {
          localStorage.setItem("user", JSON.stringify(userData));
          setUser(userData);
          fetchCart();
          fetchUser();
          onClose();
        }}
      />
    </AuthModal>
  );
}

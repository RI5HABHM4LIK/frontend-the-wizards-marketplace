"use client";
import AuthModal from "./AuthModal";
import SignupForm from "./SignupForm";

export default function SignupModal({ onClose, setUser }) {
  return (
    <AuthModal isOpen={true} onClose={onClose}>
      <SignupForm
        onSuccess={(userData) => {
          localStorage.setItem("user", JSON.stringify(userData));
          setUser(userData);
          onClose();
        }}
      />
    </AuthModal>
  );
}

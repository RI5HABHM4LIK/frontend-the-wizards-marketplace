"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";
import api from "@/lib/axios";

const navLinks = [
  { name: "Herbology", href: "/categories/herbology" },
  { name: "Potions", href: "/categories/potions" },
  { name: "Artifacts", href: "/categories/artifacts" },
  { name: "Quidditch & House Gear", href: "/categories/quidditch-house-gear" },
];

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = useState(null); // store logged-in user
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { cart } = useCart();
  const [showCart, setShowCart] = useState(false);
  const router = useRouter();

  // Optional: auto-check login state if you store session in cookie
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      localStorage.removeItem("user");
      setUser(null);
      router.push("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className="w-full bg-purple-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Wizard Marketplace"
            width={120}
            height={120}
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-yellow-400 transition text-lg ${
                pathname === link.href ? "text-yellow-400 font-semibold" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons + Cart */}
        {/* Auth Buttons + Cart */}
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-black font-semibold shadow"
              >
                Login
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold shadow"
              >
                Signup
              </button>
            </>
          ) : (
            <>
              {/* Cart Icon (logged-in users) */}
              <Link
                href="/cart"
                className="p-2 rounded-full hover:bg-purple-800"
              >
                <div className="relative inline-block">
                  <ShoppingCart size={36} />
                  <span
                    className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3
              bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 
              flex items-center justify-center shadow"
                  >
                    {cart?.items?.length ?? 0}
                  </span>
                </div>
              </Link>

              {/* My Orders button (orange) */}
              <Link
                href="/my-orders"
                className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow"
              >
                My Orders
              </Link>

              <Link
                href="/profile"
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow"
              >
                My Profile
              </Link>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold shadow"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} setUser={setUser} />
      )}
      {showSignup && (
        <SignupModal onClose={() => setShowSignup(false)} setUser={setUser} />
      )}
      {showCart && <CartDrawer onClose={() => setShowCart(false)} />}
    </header>
  );
}

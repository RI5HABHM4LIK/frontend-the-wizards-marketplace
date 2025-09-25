"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { toast } from "react-toastify";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutModal({
  isOpen,
  onClose,
  subtotal,
  deliveryFee,
}) {
  const { cart, fetchCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const total = subtotal + deliveryFee;
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;

    const fetchProfile = async () => {
      try {
        setLoadingProfile(true);
        const res = await api.get("/auth/profile");
        if (res.data.shippingAddress) {
          setShippingAddress(res.data.shippingAddress);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch profile");
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [isOpen]);

  const handleUpdateAddress = async () => {
    try {
      await api.put("/auth/profile", { shippingAddress });
      toast.success("Shipping address updated!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update address");
    }
  };

  const handlePlaceOrder = async () => {
    try {
      setPlacingOrder(true);

      const res = await api.post(
        "/orders",
        {
          orderItems: cart.items.map((item) => ({
            product: item.productId._id,
            name: item.productId.name,
            image: item.productId.image,
            qty: item.quantity,
            price: item.productId.price,
          })),
          paymentMethod,
          itemsPrice: subtotal,
          shippingPrice: deliveryFee,
          totalPrice: total,
        },
        { withCredentials: true }
      );

      // ✅ Refresh cart from backend (will be empty now)
      await fetchCart();

      // ✅ Close modal
      onClose();

      // ✅ Redirect user to My Orders page
      router.push("/my-orders");

      toast.success("Order placed successfully!");
    } catch (err) {
      console.error("Order failed:", err.response?.data || err.message);
      toast.error("Failed to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col relative text-gray-900">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl cursor-pointer"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-3xl font-bold p-6 pb-2 text-gray-900">
          Checkout 🧾
        </h2>

        {/* Content with scroll */}
        <div className="px-6 pb-6 overflow-y-auto flex-1">
          {/* Payment Method */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3">Payment Method</h3>
            <div className="flex gap-6">
              {["COD", "Online"].map((method) => (
                <label key={method} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>
                    {method === "COD" ? "Cash on Delivery" : "Online Payment"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-3">Shipping Address</h3>
            {loadingProfile ? (
              <p>Loading address...</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={shippingAddress.fullName}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      fullName: e.target.value,
                    })
                  }
                  className="border p-2 rounded"
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={shippingAddress.address}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      address: e.target.value,
                    })
                  }
                  className="border p-2 rounded sm:col-span-2"
                />
                <input
                  type="text"
                  placeholder="City"
                  value={shippingAddress.city}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      city: e.target.value,
                    })
                  }
                  className="border p-2 rounded"
                />
                <input
                  type="text"
                  placeholder="Postal Code"
                  value={shippingAddress.postalCode}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      postalCode: e.target.value,
                    })
                  }
                  className="border p-2 rounded"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={shippingAddress.country}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      country: e.target.value,
                    })
                  }
                  className="border p-2 rounded"
                />
              </div>
            )}
            <button
              onClick={handleUpdateAddress}
              className="mt-3 bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg"
            >
              Update Address
            </button>
          </div>

          {/* Order Summary */}
          <div className="mb-8 border-t pt-4">
            <h3 className="text-xl font-semibold mb-3">Order Summary</h3>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg mt-2">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Fixed footer with Place Order button */}
        <div className="p-6 border-t">
          <button
            onClick={handlePlaceOrder}
            disabled={placingOrder}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-purple-900 font-bold py-3 rounded-xl shadow-md transition"
          >
            {placingOrder ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

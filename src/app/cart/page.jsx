"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import CheckoutModal from "@/components/CheckoutModal";

export default function CartPage() {
  const { cart, updateQuantity, removeItem } = useCart();
  const [loading, setLoading] = useState(true);
  const [showCheckout, setShowCheckout] = useState(false);

  // Simulate loading logic — update this depending on how `useCart()` works
  useEffect(() => {
    if (cart && typeof cart === "object") {
      setLoading(false);
    }
  }, [cart]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-white">
        <Image
          src="/loader.gif"
          alt="Loading..."
          width={100}
          height={100}
          priority
        />
      </div>
    );
  }

  if (!cart?.items?.length) {
    return (
      <Link
        href="/"
        className="w-full h-screen bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/cart.jpeg')" }}
      ></Link>
    );
  }

  const subtotal = cart.items.reduce((sum, item) => {
    const price = item?.productId?.price ?? item?.price ?? 0;
    const qty = item?.quantity ?? 0;
    return sum + price * qty;
  }, 0);

  const deliveryFee = 5;
  const total = subtotal + deliveryFee;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Title */}
      <h1 className="text-4xl font-extrabold mb-10 text-center text-purple-900">
        Your Cart 🛒
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.items.map((item) => {
            const price = item?.productId?.price ?? item?.price ?? 0;
            const qty = item?.quantity ?? 0;
            const totalItemPrice = price * qty;

            return (
              <div
                key={item.productId?._id}
                className="flex items-center gap-6 bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition"
              >
                {item.productId?.image && (
                  <div className="w-28 h-28 relative flex-shrink-0">
                    <Image
                      src={item.productId.image}
                      alt={item.productId?.name ?? "Product"}
                      fill
                      className="object-cover rounded-xl"
                    />
                  </div>
                )}

                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-purple-900">
                    {item.productId?.name ?? "Unknown Product"}
                  </h2>
                  <p className="text-sm text-gray-500">${price} each</p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => {
                        if (qty > 1) {
                          updateQuantity(item.productId?._id, qty - 1);
                        }
                      }}
                      disabled={qty <= 1}
                      className="px-2 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                    >
                      -
                    </button>
                    <span className="px-3 font-medium">{qty}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.productId?._id, qty + 1)
                      }
                      className="px-2 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-orange-600">
                    ${totalItemPrice.toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeItem(item.productId?._id)}
                    className="text-red-500 text-sm hover:underline mt-2 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Card */}
        <div className="bg-purple-900 text-white rounded-2xl p-6 shadow-xl flex flex-col justify-between h-[350px]">
          <div>
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2 text-gray-200">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-200">
              <span>Delivery</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="border-t border-purple-700 pt-4 flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={() => setShowCheckout(true)}
            className="mt-6 w-full py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-purple-900 font-bold shadow-md transition"
          >
            Proceed to Checkout 🧾
          </button>

          <CheckoutModal
            isOpen={showCheckout}
            onClose={() => setShowCheckout(false)}
            subtotal={subtotal}
            deliveryFee={deliveryFee}
          />
        </div>
      </div>
    </div>
  );
}

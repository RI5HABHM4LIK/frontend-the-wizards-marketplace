"use client";
import { X, Plus, Minus, Trash } from "lucide-react";
import { useCart } from "../context/CartContext";
import Image from "next/image";

export default function CartDrawer({ onClose }) {
  const { cart, updateQuantity, removeItem } = useCart();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end">
      <div className="w-96 bg-white h-full shadow-lg p-6 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-xl font-bold">My Cart</h2>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto mt-4 space-y-4">
          {cart?.items?.length > 0 ? (
            cart.items.map((item) => (
              <div
                key={item.productId._id}
                className="flex gap-4 items-center border-b pb-3"
              >
                <Image
                  src={item.productId.image}
                  alt={item.productId.name}
                  width={60}
                  height={60}
                  className="rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.productId.name}</h3>
                  <p className="text-sm text-gray-600">
                    ${item.productId.price}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      className="p-1 border rounded"
                      onClick={() =>
                        updateQuantity(item.productId._id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="p-1 border rounded"
                      onClick={() =>
                        updateQuantity(item.productId._id, item.quantity + 1)
                      }
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      className="ml-auto text-red-600"
                      onClick={() => removeItem(item.productId._id)}
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">Your cart is empty.</p>
          )}
        </div>

        {/* Footer */}
        {cart?.items?.length > 0 && (
          <div className="border-t pt-4">
            <button className="w-full bg-purple-700 text-white py-2 rounded-lg">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

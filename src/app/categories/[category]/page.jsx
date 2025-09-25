"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../lib/axios";
import { useCart } from "@/context/CartContext";
import { toast } from "react-toastify";
import { useUser } from "@/hook/useUser";

// Configuration for each category
const CATEGORY_CONFIG = {
  artifacts: {
    title: "Artifacts Market",
    emoji: "📜",
    apiCategory: "Artifacts",
    filters: ["Common", "Rare", "Legendary"],
    badgeColor: "purple",
  },
  herbology: {
    title: "Herbology Market",
    emoji: "🌱",
    apiCategory: "Herbology",
    filters: ["Healing", "Dangerous", "Rare"],
    badgeColor: "green",
  },
  potions: {
    title: "Potions Market",
    emoji: "⚗️",
    apiCategory: "Potions",
    filters: ["Beginner", "Advanced", "Restricted"],
    badgeColor: "blue",
  },
  "quidditch-house-gear": {
    title: "Quidditch & House Gear",
    emoji: "🏆",
    apiCategory: "Quidditch & House Gear",
    filters: ["Brooms", "House Clothing", "Accessories"],
    badgeColor: "yellow",
  },
};

export default function CategoryPage() {
  const params = useParams();
  const categoryKey = params.category?.toString();
  const config = CATEGORY_CONFIG[categoryKey];

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const { addToCart } = useCart();
  const { user } = useUser();

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.info("Please login to add products to your cart 🛒");
      return;
    }
    try {
      await addToCart(product._id, 1);
      toast.success(`${product.name} added to cart 🛒`);
    } catch (err) {
      toast.error("Failed to add product ❌");
    }
  };

  useEffect(() => {
    if (!config) return;

    const fetchProducts = async () => {
      try {
        const res = await api.get("/products", {
          params: { category: config.apiCategory },
        });
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch products for", categoryKey, err);
      }
    };

    fetchProducts();
  }, [config, categoryKey]);

  if (!config) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold text-red-500">Category not found</h1>
        <p className="text-gray-600 mt-2">
          Please check the URL or return to the categories page.
        </p>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter ? p.filter === filter : true;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-6xl mx-auto py-12">
      <h1 className="text-4xl font-extrabold text-orange-600 mb-10 text-center">
        {config.emoji} {config.title}
      </h1>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <input
          type="text"
          placeholder={`Search ${config.apiCategory}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full sm:w-1/3 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500"
        >
          <option value="">All Filters</option>
          {config.filters.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center">No matching products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-xl font-bold mb-2">{product.name}</h2>
                <span
                  className={`text-sm bg-${config.badgeColor}-100 text-${config.badgeColor}-800 px-2 py-1 rounded-full mb-2 w-fit`}
                >
                  {product.filter}
                </span>
                <p className="text-gray-600 mb-3 flex-1">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-orange-600 font-bold">
                    ${product.price}
                  </span>
                  <button
                    className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded-lg text-sm transition"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

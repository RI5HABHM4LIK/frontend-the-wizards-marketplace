"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import api from "../lib/axios";
import { useCart } from "@/context/CartContext";
import { toast } from "react-toastify";
import { useUser } from "@/hook/useUser";

const categories = [
  {
    name: "Herbology",
    slug: "herbology",
    image: "/herbology.jpeg",
    expanded: "/HerbologyExpanded.png",
    description:
      "Discover enchanted herbs, glowing plants, and magical ingredients used in spells and remedies.",
  },
  {
    name: "Potions",
    slug: "potions",
    image: "/potions.jpeg",
    expanded: "/PotionsExpanded.png",
    description:
      "Brew elixirs, tonics, and mystical brews. From Felix Felicis to Polyjuice, potions shape destinies.",
  },
  {
    name: "Artifacts",
    slug: "artifacts",
    image: "/Artifacts.jpeg",
    expanded: "/ArtifactsExpanded.png",
    description:
      "Ancient relics, enchanted objects, and mystical items passed down through wizarding history.",
  },
  {
    name: "Quidditch & House Gear",
    slug: "quidditch-house-gear",
    image: "/Quidditch.jpeg",
    expanded: "/QuidditchExpanded.png",
    description:
      "Gear up with brooms, house scarves, and Quidditch essentials for champions of every house.",
  },
];

export default function HomePage() {
  const [productsByCategory, setProductsByCategory] = useState({});
  const { addToCart } = useCart();
  const { user } = useUser();

  // ✅ wrapper with toast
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
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        const allProducts = res.data;

        const grouped = categories.reduce((acc, cat) => {
          acc[cat.name] = allProducts
            .filter((p) => p.category === cat.name)
            .slice(0, 4); // only 4 per category
          return acc;
        }, {});

        setProductsByCategory(grouped);
      } catch (err) {
        console.error("Failed to fetch products", err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="flex flex-col items-center text-center">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center">
        <Image
          src="/hero.jpeg"
          alt="Wizard Marketplace Hero"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="relative z-10 text-white drop-shadow-lg">
          <h1 className="text-5xl font-bold mb-4">
            The Wizard&apos;s Marketplace
          </h1>
          <p className="text-xl mb-6">
            Where witches and wizards find their treasures.
          </p>
          <div className="space-x-4">
            <Link href="#categories">
              <button className="px-6 py-3 bg-purple-700 hover:bg-purple-800 rounded-2xl shadow-lg cursor-pointer">
                Shop Now
              </button>
            </Link>
            <a href="#categories">
              <button className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-2xl shadow-lg cursor-pointer">
                Explore Categories
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 w-full max-w-6xl">
        <h2 className="text-3xl font-bold mb-10">Explore Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link key={cat.name} href={`/categories/${cat.slug}`}>
              <div className="group rounded-2xl overflow-hidden shadow-lg bg-white hover:scale-105 transition-transform cursor-pointer">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  width={500}
                  height={500}
                  className="object-cover w-full h-60"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold group-hover:text-purple-700">
                    {cat.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Expanded Sections with Products */}
      <section className="w-full max-w-6xl space-y-20 py-16">
        {categories.map((cat, index) => (
          <div key={cat.name} className="space-y-10">
            {/* Expanded Image + Category Info */}
            <div
              className={`flex flex-col md:flex-row items-center gap-10 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1">
                <Image
                  src={cat.expanded}
                  alt={`${cat.name} Expanded`}
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-lg object-cover w-full h-[400px]"
                />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-2xl font-bold mb-4">{cat.name}</h3>
                <p className="mb-4 text-lg">{cat.description}</p>
                <p className="mb-6 text-lg text-gray-700">
                  Step into the world of {cat.name.toLowerCase()}, where magic
                  comes alive. Discover secrets known only to ancient wizards,
                  explore items that hold untold power, and uncover treasures
                  that whisper with enchantment.
                </p>
              </div>
            </div>

            {/* Heading before products */}
            <h4 className="text-3xl font-bold text-orange-600 text-center mt-6 mb-7">
              Top {cat.name} Products
            </h4>

            {/* Product List (only 3) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {productsByCategory[cat.name]?.slice(0, 3).map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 flex flex-col flex-1">
                    <h4 className="text-lg font-bold mb-1">{product.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {product.filter}
                    </p>
                    <p className="text-gray-700 text-sm mb-3 flex-1">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-orange-600 font-bold">
                        ${product.price}
                      </span>
                      <span className="text-sm text-gray-500">
                        Stock: {product.stock}
                      </span>
                    </div>

                    {/* Add to Cart button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-lg shadow-md transition cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Magical Divider */}
      <div className="w-full flex justify-center py-8">
        <div className="w-2/3 h-1 bg-gradient-to-r from-purple-500 via-yellow-400 to-purple-500 rounded-full animate-pulse" />
      </div>
    </main>
  );
}

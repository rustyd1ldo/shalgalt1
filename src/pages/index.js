"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Fetch products once
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Save favorites to localStorage on change
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove product from favorites
  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      if (prev.find((p) => p.id === product.id)) {
        // Remove from favorites
        return prev.filter((p) => p.id !== product.id);
      } else {
        // Add to favorites
        return [...prev, product];
      }
    });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Product List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((product) => {
          const isFavorited = favorites.some((fav) => fav.id === product.id);
          return (
            <div
              key={product.id}
              className="flex items-center gap-4 border p-4 rounded-lg shadow"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-24 h-24 object-contain"
              />
              <div className="flex-grow">
                <h2 className="text-xl font-semibold">{product.title}</h2>
                <p className="text-gray-700">${product.price}</p>
              </div>
              <button
                onClick={() => toggleFavorite(product)}
                className={`px-4 py-2 rounded-lg text-white ${
                  isFavorited
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {isFavorited ? "Remove Favorite" : "Add Favorite"}
              </button>
            </div>
          );
        })}
      </div>

      <h2 className="text-3xl font-bold mt-12 mb-6">Your Favorites</h2>
      {favorites.length === 0 ? (
        <p className="text-gray-600">You have no favorites yet.</p>
      ) : (
        <ul className="space-y-4">
          {favorites.map((fav) => (
            <li
              key={fav.id}
              className="flex items-center gap-4 border p-4 rounded-lg shadow"
            >
              <img
                src={fav.image}
                alt={fav.title}
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="font-semibold">{fav.title}</h3>
                <p>${fav.price}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import { Context } from "vm";
export default function Header() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <div
      className={`flex justify-between w-full h-[100px] ${
        theme === "dark"
          ? "bg-gray-800 text-white border-white"
          : "bg-white text-black border-black"
      }`}
    >
      <h1 className="text-[50px] font-bold m-4">My Store.</h1>
      <button
        className={`border-2 px-4 py-2 rounded  ${
          theme === "dark"
            ? "bg-gray-700 text-white border-white"
            : "bg-white text-black border-black"
        }`}
        onClick={toggleTheme}
      >
        {theme === "dark" ? "Dark" : "Light"} Theme
      </button>
    </div>
  );
}

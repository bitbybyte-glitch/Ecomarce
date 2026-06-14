import { useState, useEffect } from "react";
import {useFilter} from "./FilterContext";

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

const Sidebar = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    setKeyword,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "apple",
    "watch",
    "Fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        // console.log(data.products);
        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleRadioChangeCategories = (category: string) => {
    setSelectedCategory(category);
  };

  const handleKeywordClick = (keyword: string) => {
    setKeyword(keyword);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setKeyword("");
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMinPrice(value ? parseFloat(value) : undefined);
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setMaxPrice(value ? parseFloat(value) : undefined);
  };

return (
  <aside className="hidden md:block w-72 h-screen sticky top-0 overflow-y-auto bg-white border-r border-gray-200 shadow-xl p-6">
    <div className="mb-8">
      <h1 className="text-4xl font-extrabold bg-linear-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        React Store
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Find your favorite products
      </p>
    </div>
    <div className="bg-gray-50 p-4 rounded-2xl shadow-sm mb-6">
      <h2 className="font-semibold mb-3 text-gray-700">
        Search Product
      </h2>

      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
    <div className="bg-gray-50 p-4 rounded-2xl shadow-sm mb-6">
      <h2 className="font-semibold mb-3 text-gray-700">
        Price Range
      </h2>

      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Min"
          value={minPrice ?? ""}
          onChange={handleMinPriceChange}
          className="w-full px-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="number"
          placeholder="Max"
          value={maxPrice ?? ""}
          onChange={handleMaxPriceChange}
          className="w-full px-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
    <div className="bg-gray-50 p-4 rounded-2xl shadow-sm mb-6">
      <h2 className="font-semibold mb-4 text-gray-700">
        Categories
      </h2>

      <div className="space-y-2 max-h-60 overflow-y-auto">
        <label
          className={`flex items-center p-3 rounded-xl cursor-pointer transition ${
            selectedCategory === ""
              ? "bg-blue-100 border border-blue-400"
              : "hover:bg-gray-100"
          }`}
        >
          <input
            type="radio"
            name="category"
            checked={selectedCategory === ""}
            onChange={() => setSelectedCategory("")}
            className="mr-3"
          />
          All Products
        </label>

        {categories.map((category) => (
          <label
            key={category}
            className={`flex items-center p-3 rounded-xl cursor-pointer transition ${
              selectedCategory === category
                ? "bg-blue-100 border border-blue-400"
                : "hover:bg-gray-100"
            }`}
          >
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category}
              onChange={() =>
                handleRadioChangeCategories(category)
              }
              className="mr-3"
            />

            <span className="capitalize">
              {category}
            </span>
          </label>
        ))}
      </div>
    </div>

    <div className="bg-gray-50 p-4 rounded-2xl shadow-sm mb-6">
      <h2 className="font-semibold mb-4 text-gray-700">
        Trending Keywords
      </h2>

      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <button
            key={keyword}
            onClick={() => handleKeywordClick(keyword)}
            className="px-4 py-2 text-sm font-medium rounded-full bg-white border hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"
          >
            #{keyword}
          </button>
        ))}
      </div>
    </div>

    <button
      onClick={handleResetFilters}
      className="w-full py-3 rounded-xl font-semibold text-white bg-linear-to-r from-red-500 to-pink-500 hover:scale-105 transition duration-300 shadow-lg"
    >
      Reset Filters
    </button>
  </aside>
);
};

export default Sidebar;
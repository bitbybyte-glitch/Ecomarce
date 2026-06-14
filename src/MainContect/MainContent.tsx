import { useEffect, useState } from "react";
import axios from "axios";
import  {useFilter } from "../Component/FilterContext";
import BookCard from "./BookCard";
import { Tally3 } from "lucide-react";

interface Product {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  rating: number;
  category: string;
}

type FilterType = "all" | "cheap" | "expensive" | "popular";

const MainContent = () => {
  const { searchQuery, selectedCategory, minPrice, maxPrice, keyword } =
    useFilter();

  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [totalProducts, setTotalProducts] = useState(0);

  const itemsPerPage = 12;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${
          (currentPage - 1) * itemsPerPage
        }`;

        if (keyword.trim()) {
          url = `https://dummyjson.com/products/search?q=${keyword}`;
        }

        const response = await axios.get(url);

        setProducts(response.data.products);
        setTotalProducts(response.data.total);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchProducts();
  }, [currentPage, keyword]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, minPrice, maxPrice, keyword]);

  const getFilteredProducts = () => {
    let filteredProducts = [...products];

    if (selectedCategory) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (minPrice !== undefined) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= minPrice
      );
    }

    if (maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= maxPrice
      );
    }

    if (searchQuery.trim()) {
      filteredProducts = filteredProducts.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (filter) {
      case "cheap":
        return [...filteredProducts].sort((a, b) => a.price - b.price);

      case "expensive":
        return [...filteredProducts].sort((a, b) => b.price - a.price);

      case "popular":
        return [...filteredProducts].sort((a, b) => b.rating - a.rating);

      default:
        return filteredProducts;
    }
  };

  const filteredProducts = getFilteredProducts();

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const getPaginationButtons = () => {
    const buttons: number[] = [];

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) {
      endPage = Math.min(5, totalPages);
    }

    if (currentPage >= totalPages - 2) {
      startPage = Math.max(1, totalPages - 4);
    }

    for (let page = startPage; page <= endPage; page++) {
      buttons.push(page);
    }

    return buttons;
  };
return (
  <section className="flex-1 p-6 bg-slate-50 min-h-screen">
    {/* Header */}
    <div className="flex flex-col md:flex-row justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Discover Products
        </h1>
        <p className="text-slate-500 mt-1">
          {filteredProducts.length} products available
        </p>
      </div>

      <div className="relative mt-4 md:mt-0">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white shadow-md hover:shadow-lg transition"
        >
          <Tally3 size={18} />

          {filter === "all"
            ? "Sort Products"
            : filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl overflow-hidden z-50">
            {[
              { label: "All Products", value: "all" },
              { label: "Lowest Price", value: "cheap" },
              { label: "Highest Price", value: "expensive" },
              { label: "Top Rated", value: "popular" },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  setFilter(item.value as FilterType);
                  setDropdownOpen(false);
                }}
                className="w-full text-left px-5 py-3 hover:bg-slate-100 transition"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>

    {filteredProducts.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {filteredProducts.map((product) => (
          <BookCard
            key={product.id}
            id={product.id}
            title={product.title}
            image={product.thumbnail}
            price={product.price}
          />
        ))}
      </div>
    ) : (
      <div className="flex flex-col justify-center items-center py-24">
        <div className="text-7xl mb-4">📦</div>

        <h2 className="text-2xl font-bold text-slate-700">
          No Products Found
        </h2>

        <p className="text-slate-500 mt-2">
          Try changing your filters or search keyword.
        </p>
      </div>
    )}

    {totalPages > 1 && (
      <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-5 py-2 rounded-xl bg-white shadow hover:bg-slate-100 disabled:opacity-40"
        >
          ← Prev
        </button>

        {getPaginationButtons().map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-11 h-11 rounded-xl font-semibold transition ${
              page === currentPage
                ? "bg-linear-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                : "bg-white hover:bg-slate-100 shadow"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-5 py-2 rounded-xl bg-white shadow hover:bg-slate-100 disabled:opacity-40"
        >
          Next →
        </button>
      </div>
    )}
  </section>
);

};

export default MainContent;
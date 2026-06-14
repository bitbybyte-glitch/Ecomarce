import { Route, Routes, useLocation, Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

import Sidebar from "./Component/Sidebar";
import ProductPage from "./ProductPage/ProductPage";
import MainContent from "./MainContect/MainContent";
import TopSellers from "./TopSaler&Blogs/TopSaller";
import PopularBlogs from "./TopSaler&Blogs/PopulerBlogs";
import CartPage from "./ProductPage/CartPage";

import { useCart } from "./Component/CartContext";

export default function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const { totalItems } = useCart();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 flex">
      {/* Sidebar */}
      <Sidebar className="hidden md:block w-72 sticky top-0 h-screen" />

      {/* Main Section */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex justify-end items-center p-4 border-b bg-white sticky top-0 z-50">
          <Link to="/cart" className="relative">
            <ShoppingCart size={28} />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs min-w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
        </header>

        {/* Routes */}
        <main className="flex-1 p-4 lg:p-6 overflow-hidden">
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
      </div>

      {/* Right Sidebar */}
      {isHomePage && (
        <aside className="hidden xl:block w-80 p-6">
          <div className="sticky top-5 space-y-5">
            <TopSellers />
            <PopularBlogs />
          </div>
        </aside>
      )}
    </div>
  );
}
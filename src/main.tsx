import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { FilterProvider } from "./Component/FilterContext";
import { CartProvider } from "./Component/CartContext.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <FilterProvider>
  <CartProvider>
    <App />
  </CartProvider>
</FilterProvider>
  </React.StrictMode>
);
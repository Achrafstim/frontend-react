import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

import { ProductsProvider } from "./context/ProductsContext";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <BrowserRouter>
      <ProductsProvider>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </ProductsProvider>
    </BrowserRouter>
  );
}

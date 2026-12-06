import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { LuxuryHeader } from "@/components/layout/LuxuryHeader";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { HomePage } from "@/pages/HomePage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { CheckoutPage } from "@/pages/CheckoutPage";

export function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <CustomCursor />
        <LuxuryHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <CartDrawer />
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;

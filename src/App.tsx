import { BrowserRouter, Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import { CartProvider } from "./contexts/CartContext";

import Home from "./pages/Home";
import Product from "./pages/Product";
import SuccessPurchase from "./pages/SuccessPurchase";

import "./App.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/product/:name" element={<Product />} />
            <Route path="/product/success" element={<SuccessPurchase />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

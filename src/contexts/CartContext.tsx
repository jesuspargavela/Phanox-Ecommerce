import { createContext, useState } from "react";

import type { Product } from "../models/Product";

interface CartContextType {
  cart: number;
  products: Product[];
  setCart: React.Dispatch<React.SetStateAction<number>>;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const CartContext = createContext<CartContextType | null>(null);

interface CartType {
  children: React.ReactNode;
}

function CartProvider({ children }: CartType) {
  const [cart, setCart] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);

  return (
    <CartContext.Provider value={{ cart, products, setCart, setProducts }}>
      {children}
    </CartContext.Provider>
  );
}

export { CartContext, CartProvider };

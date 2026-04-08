import { useState } from "react";

import type { Product } from "../models/Product";

import "./product-counter.css";

interface ProductCounterType {
  product: Product;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

function ProductCounter({
  product,
  products,
  setProducts,
}: ProductCounterType) {
  const [counter, setCounter] = useState(1);

  const setQuantityOfProduct = (counter: number) => {
    const prod = products.find((p: Product) => p.id === product.id);
    if (!prod) return;
    prod.quantity = counter;
    const newQuantityProductArray = products.map((p: Product) => {
      if (p.id === prod.id) {
        return { ...p, ...prod };
      } else return { ...p };
    });
    setProducts([...newQuantityProductArray]);
    console.log(products);
  };

  return (
    <div className="mt-5 mb-5 flex gap-x-5">
      <div className="border" id="quantity">
        <span
          className="cursor-pointer p-2 text-center text-red-600"
          onClick={() => {
            let newCounter = 0;
            if (counter > 0) {
              newCounter = counter - 1;
            } else {
              newCounter = 1;
            }
            setCounter(newCounter);
            setQuantityOfProduct(newCounter);
          }}
        >
          -
        </span>
        <span className="border-r"></span>
        <span className="p-2 text-center">{counter}</span>
        <span className="border-r"></span>
        <span
          className="cursor-pointer p-2 text-center text-green-500"
          onClick={() => {
            const newCounter = counter + 1;
            setCounter(newCounter);
            setQuantityOfProduct(newCounter);
          }}
        >
          +
        </span>
      </div>
    </div>
  );
}

export default ProductCounter;

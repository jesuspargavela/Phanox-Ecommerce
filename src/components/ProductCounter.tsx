import { useState } from "react";

import type { Product } from "../models/Product";

import "./product-counter.css";

interface ProductCounterType {
  product: Product;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setSubtotal: React.Dispatch<React.SetStateAction<number>>;
}

type ButtonActionType = "increment" | "decrement";

function ProductCounter({
  product,
  products,
  setProducts,
  setSubtotal,
}: ProductCounterType) {
  const [counter, setCounter] = useState(product.quantity);

  const setQuantityOfProduct = (counter: number, action: ButtonActionType) => {
    const prod = products.find((p: Product) => p.id === product.id);
    if (!prod) return;
    prod.quantity = counter;
    const newQuantityProductArray = products.map((p: Product) => {
      if (p.id === prod.id) {
        return { ...p, ...prod };
      } else return { ...p };
    });
    setProducts(newQuantityProductArray);
    toggleQuantityProduct(action, prod);
  };

  const toggleQuantityProduct = (
    action: ButtonActionType,
    product: Product,
  ) => {
    if (action === "decrement" && product.quantity > 0) {
      setSubtotal((prevState) => prevState - product.price);
      return;
    }
    setSubtotal((prevState) => prevState + product.price);
  };

  return (
    <div className="mt-5 mb-5 flex gap-x-5">
      <div className="flex w-26 justify-around">
        <button
          type="button"
          className="cursor-pointer bg-red-600 p-2 text-center text-white"
          onClick={() => {
            let newCounter = counter - 1;
            if (newCounter === 0) newCounter = 1;
            setCounter(newCounter);
            setQuantityOfProduct(newCounter, "decrement");
          }}
          disabled={counter === 1}
        >
          -
        </button>
        <span className="p-2 text-center">{counter}</span>
        <button
          type="button"
          className="cursor-pointer border-l bg-green-600 p-2 text-center text-white"
          onClick={() => {
            const newCounter = counter + 1;
            setCounter(newCounter);
            setQuantityOfProduct(newCounter, "increment");
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default ProductCounter;

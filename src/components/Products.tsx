import { useState } from "react";

import { useNavigate } from "react-router";

import { dummy_prods, type Product } from "../models/Product";

import "./products.css";

function Products() {
  const navigate = useNavigate();

  const [products] = useState(dummy_prods);

  return (
    <section className="flex cursor-pointer flex-col items-center gap-1.5">
      <h1 className="text-6xl text-blue-950">Best Seller Products</h1>
      <p className="mb-8 text-gray-400">
        There are many speaker variation passages
      </p>
      <article className="grid grid-cols-5 gap-x-10 gap-y-3">
        {products.map((product: Product, i) => (
          <div
            key={i}
            style={i === 5 ? { gridColumnStart: 2 } : {}}
            className="flex flex-col items-start rounded-xl"
            onClick={() =>
              navigate(`/product/${product.title}`, { state: product })
            }
          >
            <img
              className="rounded-xl bg-gray-200 transition hover:-translate-y-2 hover:scale-105"
              src={product.path}
              alt={product.title}
            />
            <p>{product.title}</p>
            <p className="font-bold">${product.price}</p>
          </div>
        ))}
      </article>
    </section>
  );
}

export default Products;

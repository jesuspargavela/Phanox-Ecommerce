import { useState } from "react";

import { useNavigate } from "react-router";

import { dummy_prods, type Product } from "../models/Product";

import "./infinite-slider-gallery.css";

function InfiniteSliderGallery() {
  const navigate = useNavigate();

  const [products] = useState(dummy_prods);

  return (
    <section className="mb-10 flex flex-col items-center gap-y-5">
      <h1 className="text-3xl text-blue-950">You May Also Like</h1>
      <article className="paused animate-marquee flex justify-center gap-x-3">
        {products.map((product: Product, i) => (
          <div
            key={i}
            className="flex w-44 flex-col items-start rounded-xl"
            onClick={() =>
              navigate(`/product/${product.title}`, { state: product })
            }
          >
            <img
              className="hover: cursor-pointer rounded-xl bg-gray-200 transition hover:-translate-y-2 hover:scale-105"
              src={`/${product.path}`}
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

export default InfiniteSliderGallery;

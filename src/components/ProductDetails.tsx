import { useState } from "react";

import { FaTimes, FaChevronLeft } from "react-icons/fa";

import ImageGallery from "./ImageGallery";
import StarRating from "./StarRating";
import ProductCounter from "./ProductCounter";
import InfiniteSliderGallery from "./InfiniteSliderGallery";
import Drawer from "./Drawer";

import { type Product } from "../models/Product";

import { useCart } from "../hooks/useCart";

import "./product-details.css";

interface ProductType {
  product: Product;
}

function ProductDetails({ product }: ProductType) {
  const { cart, products, setCart, setProducts } = useCart();

  const [isOpen, setIsOpen] = useState(false);

  const [subtotal, setSubtotal] = useState(0);

  const insertIntoCart = (product: Product) => {
    const prod = products.find((p: Product) => p.id === product.id);
    if (prod) return;
    const newProducts = [...products, product];
    setCart((prevState) => prevState + 1);
    setProducts(newProducts);
    setSubtotal((prevState) => prevState + product.price);
  };

  const deleteProductFromCart = (product: Product) => {
    setCart((prevState) => prevState - 1);
    setProducts(products.filter((p: Product) => p.id !== product.id));
    setSubtotal((prevState) => prevState - product.price * product.quantity);
  };

  return (
    <>
      <section className="m-20 flex gap-x-6">
        <article className="flex w-5xl flex-col gap-y-5">
          <img
            className="cursor-pointer rounded-xl bg-gray-200 hover:bg-red-600"
            src={`/${product.path}`}
            alt={product.title}
          />
          <ImageGallery title={product.title} path={product.path} />
        </article>
        <article className="flex flex-col items-start gap-y-5">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <StarRating />
          <h3 className="font-bold">Details:</h3>
          <p>{product.details}</p>
          <h2 className="mt-2 text-2xl font-bold text-red-600">
            ${product.price}
          </h2>
          <div className="flex gap-x-5">
            <button
              className="cursor-pointer border px-10 py-2 text-red-600 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
              type="button"
              onClick={() => insertIntoCart(product)}
            >
              Add to cart
            </button>
            <button
              className="cursor-pointer bg-red-600 px-10 py-2 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
              type="button"
              onClick={() => setIsOpen((prevState) => !prevState)}
            >
              Buy now
            </button>
          </div>
        </article>
      </section>
      <InfiniteSliderGallery />
      <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
        <div className="flex flex-col gap-y-10">
          <div className="flex items-center gap-x-2">
            <FaChevronLeft
              className="cursor-pointer"
              onClick={() => setIsOpen((prevState) => !prevState)}
            />
            <h2 className="font-bold">Your Cart</h2>
            <span className="font-bold text-red-600">({cart} items)</span>
          </div>
          <div>
            <ul className="flex flex-col gap-y-10">
              {products.map((p: Product) => {
                return (
                  <li className="flex gap-x-5">
                    <div className="flex">
                      <img
                        className="w-44 rounded-xl bg-gray-200"
                        src={`/${p.path}`}
                        alt={p.title}
                      />
                    </div>
                    <div className="flex w-full justify-between">
                      <div className="flex flex-col gap-y-15">
                        <h1 className="text-xl font-extrabold">{p.title}</h1>
                        <ProductCounter
                          product={p}
                          products={products}
                          setProducts={setProducts}
                          setSubtotal={setSubtotal}
                        />
                      </div>
                      <div className="flex flex-col gap-y-20">
                        <h1 className="text-xl font-extrabold">${p.price}</h1>
                        <FaTimes
                          className="cursor-pointer text-red-600"
                          onClick={() => deleteProductFromCart(product)}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-15 flex justify-around">
              <h2 className="font-bold">Subtotal:</h2>
              <h2 className="font-bold">${subtotal}</h2>
            </div>
            <div className="mt-7 flex">
              <button
                className="w-full cursor-pointer rounded-xl bg-red-600 p-3 text-2xl text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
                type="button"
              >
                PAY WITH STRIPE
              </button>
            </div>
          </div>
        </div>
      </Drawer>
    </>
  );
}

export default ProductDetails;

import { useEffect } from "react";

import { useNavigate } from "react-router";

import { FaCheckCircle } from "react-icons/fa";

import Footer from "../components/Footer";

import { useCart } from "../hooks/useCart";

import confettiFireworks from "../utils/confetti";

import "./success-purchase.css";

function SuccessPurchase() {
  const { setCart, setProducts } = useCart();

  const navigate = useNavigate();

  useEffect(() => {
    setCart(0);
    setProducts([]);
    confettiFireworks();
  }, [setCart, setProducts]);

  return (
    <>
      <section className="flex h-140 items-center justify-center">
        <article className="flex h-1/2 w-2xl flex-col items-center justify-center gap-y-5 rounded-xl bg-gray-300">
          <FaCheckCircle className="text-green-600" />
          <h1 className="text-3xl font-bold text-blue-950">
            Thank you for your purchase
          </h1>
          <h2 className="-mt-5">Check your email inbox for the receipt.</h2>
          <p>
            If you have any questions, please email{" "}
            <em className="text-red-600">orders@example.com</em>
          </p>
          <button
            className="w-1/2 cursor-pointer rounded-xl bg-red-600 p-2 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110"
            type="button"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </article>
      </section>
      <Footer />
    </>
  );
}

export default SuccessPurchase;

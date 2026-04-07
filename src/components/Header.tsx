import { FaShoppingBag } from "react-icons/fa";

import { useCart } from "../hooks/useCart";

import "./header.css";

function Header() {
  const { cart } = useCart();

  return (
    <header className="flex w-full items-baseline justify-between bg-white p-3">
      <h1 className="text-xl">PHANOX</h1>
      <div className="flex flex-col">
        <span className="absolute top-2 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white">
          {cart}
        </span>
        <FaShoppingBag className="mr-2.5" />
      </div>
    </header>
  );
}

export default Header;

import { useLocation } from "react-router";

import ProductDetails from "../components/ProductDetails";
import Footer from "../components/Footer";

function Product() {
  const { state } = useLocation();

  return (
    <>
      <ProductDetails product={state} />
      <Footer />
    </>
  );
}

export default Product;

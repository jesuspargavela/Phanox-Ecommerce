import Hero from "./Hero";
import Products from "./Products";
import ShoppingBanner from "./ShoppingBanner";
import Footer from "./Footer";

import "./content.css";

function Content() {
  return (
    <main className="flex h-screen w-full flex-col gap-y-20 px-15 pt-2">
      <Hero />
      <Products />
      <ShoppingBanner />
      <Footer />
    </main>
  );
}

export default Content;

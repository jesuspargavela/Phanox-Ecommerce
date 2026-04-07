import "./shopping-banner.css";

function ShoppingBanner() {
  return (
    <section className="mt-10 flex h-full w-full justify-between rounded-xl bg-red-600 p-11">
      <article className="flex flex-col justify-center gap-y-5">
        <h3 className="text-white">20% OFF</h3>
        <h1 className="ml-2 text-8xl font-bold text-white">FINE</h1>
        <h1 className="ml-2 text-8xl font-bold text-white">SMILE</h1>
        <h3 className="text-white">15 Nov to 7 dec</h3>
      </article>
      <article className="absolute top-325 left-95">
        <img src="headphones_c_1.webp" alt="Shopping Headphones" />
      </article>
      <article className="flex flex-col justify-center gap-y-5">
        <h3 className="font-bold text-white">Beats Solo Air</h3>
        <h1 className="text-6xl font-bold text-white">Summer Sale</h1>
        <p className="text-white">
          company that's grown from 270 to 480 employees in the last 12 months.
        </p>
        <button
          type="button"
          className="w-1/4 cursor-pointer rounded-xl bg-white p-1 text-red-600"
        >
          Shop Now
        </button>
      </article>
    </section>
  );
}

export default ShoppingBanner;

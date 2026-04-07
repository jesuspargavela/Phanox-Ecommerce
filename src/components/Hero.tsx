import "./hero.css";

function Hero() {
  return (
    <section className="flex h-screen w-full rounded-xl bg-gray-300 px-8 py-20">
      <article className="flex flex-col justify-center gap-y-5">
        <h3>Beats solo</h3>
        <h1 className="text-6xl font-bold">Wireless</h1>
        <h1 className="-mt-5 text-9xl font-bold text-white">HEADPHONE</h1>
        <button
          type="button"
          className="ml-4 w-1/4 cursor-pointer rounded-xl bg-red-500 p-1 text-white"
        >
          Shop wireless headphone
        </button>
      </article>
      <article className="absolute bottom-57 left-128">
        <img
          className="h-115"
          src="headphones_a_1.webp"
          alt="Hero Headphones"
        />
      </article>
      <article className="mr-27 ml-18 flex flex-col items-end justify-end text-right">
        <h6 className="font-bold">Description</h6>
        <p className="w-11/12">
          The game begins here. With Immortal1000D gaming headphones, don't just
          play the game - feel it, live it, and own it. Level up your audio game
          with 7.1 Channel.
        </p>
      </article>
    </section>
  );
}

export default Hero;

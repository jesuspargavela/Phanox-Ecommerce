import { useState } from "react";

import "./product-counter.css";

function ProductCounter() {
  const [counter, setCounter] = useState(1);

  return (
    <div className="mt-5 mb-5 flex gap-x-5">
      <div className="border" id="quantity">
        <span
          className="cursor-pointer p-2 text-center text-red-600"
          onClick={() => {
            if (counter === 1) {
              setCounter(counter);
            } else setCounter((prevState) => prevState - 1);
          }}
        >
          -
        </span>
        <span className="border-r"></span>
        <span className="p-2 text-center">{counter}</span>
        <span className="border-r"></span>
        <span
          className="cursor-pointer p-2 text-center text-green-500"
          onClick={() => setCounter((prevState) => prevState + 1)}
        >
          +
        </span>
      </div>
    </div>
  );
}

export default ProductCounter;

import { useState } from "react";

import "./star-rating.css";

function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-baseline gap-x-2">
      <div className="flex space-x-1 ">
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          return (
            <button
              key={index}
              type="button"
              onClick={() => setRating(starValue)}
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(0)}
              className="cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill={starValue <= (hover || rating) ? "currentColor" : "none"}
                stroke="currentColor"
                className={`h-8 w-8 ${
                  starValue <= (hover || rating)
                    ? "text-red-600"
                    : "text-gray-300"
                }`}
              >
                <path
                  fillRule="evenodd"
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 
                3.955a1 1 0 00.95.69h4.162c.969 0 
                1.371 1.24.588 1.81l-3.37 2.448a1 
                1 0 00-.364 1.118l1.286 3.955c.3.921-.755 
                1.688-1.54 1.118l-3.37-2.448a1 1 
                0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.285-3.955a1 
                1 0 00-.364-1.118L2.075 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 
                1 0 00.95-.69l1.285-3.955z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          );
        })}
      </div>
      <span onClick={() => setRating(0)}>(20)</span>
    </div>
  );
}

export default StarRating;

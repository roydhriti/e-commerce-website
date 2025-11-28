type Product = {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  tag?: 'NEW' | 'LIMITED DEAL' | '';
};


export function Card({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 
      w-full max-w-[350px] mx-auto sm:max-w-[300px] md:max-w-[350px]">

      {/* IMAGE SECTION */}
      <div className="relative">
        <img
          src="/neckless.svg"
          alt={product.name}
          className="w-full h-56 sm:h-64 md:h-72 object-cover"
        />

        {/* TAG BADGE */}
        {product.tag && (
          <span
            className={`absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-md ${
              product.tag === "NEW" ? "bg-purple-600" : "bg-yellow-500"
            }`}
          >
            {product.tag}
          </span>
        )}

        {/* HEART BUTTON */}
        <button className="absolute top-3 right-3 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full shadow-lg 
          flex items-center justify-center text-lg sm:text-xl hover:scale-110 transition">
          ♡
        </button>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <span className="text-xl sm:text-2xl font-bold text-gray-900">
            {product.price}
          </span>
          <span className="text-sm sm:text-lg text-gray-400 line-through">
            {product.originalPrice}
          </span>
        </div>

        <p className="text-orange-600 text-xs sm:text-sm font-medium mb-2 sm:mb-3">
          {product.discount}
        </p>

        <p className="text-gray-700 text-xs sm:text-sm line-clamp-2 mb-4 sm:mb-5">
          {product.name}
        </p>

        {/* BUTTONS */}
        <div className="flex gap-2 sm:gap-3">
          <button className="flex-1 border border-gray-300 text-gray-700 py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-50 transition">
            View Similar
          </button>

          <button className="flex-1 bg-green-600 text-white py-2 sm:py-3 rounded-lg text-xs sm:text-sm font-medium hover:bg-green-700 transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

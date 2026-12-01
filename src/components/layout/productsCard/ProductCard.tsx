import { FaSearch } from "react-icons/fa";
import { MdAddShoppingCart } from "react-icons/md";
import type { Product } from "../../../types/types";
import { FaHeart } from "react-icons/fa6";

type ProductCardProp = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProp) => {
  return (
    <>
      <article key={product.id} className="relative group cursor-pointer">
        <div className="relative overflow-hidden w-sm">
          <img
            src={product.productImage}
            alt={product.title}
            className="w-full h-auto object-contain rounded-xl"
          />
          <div
            className="
        absolute inset-0
        flex items-start justify-center gap-8
        mt-4
        opacity-0
        -translate-y-3
        transition-all duration-300 ease-out
        group-hover:opacity-100
        group-hover:translate-y-0
      "
          >
            <button
              title="افزودن به سبد"
              className="p-3 rounded-full shadow-md shadow-white/20 duration-150 ease-in hover:bg-violet-600 transition-colors cursor-pointer"
            >
              <MdAddShoppingCart size={22} />
            </button>
            <button
              title="افزودن به علاقه مندی ها"
              className="p-3 rounded-full shadow-md shadow-white/20 duration-150 ease-in hover:bg-violet-600 transition-colors cursor-pointer"
            >
              <FaHeart size={22} />
            </button>
            <button
              title="مشاهده محصول"
              className="p-3 rounded-full shadow-md shadow-white/20 duration-150 ease-in hover:bg-violet-600 transition-colors cursor-pointer"
            >
              <FaSearch size={22} />
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-y-1 mt-3">
          <h6 className="capitalize font-bold text-xl">{product.title}</h6>
          <span className="text-accent-color font-semibold">
            {product.price.toLocaleString()} تومان
          </span>
        </div>
        {product.isDiscounted && (
          <span className="absolute top-5 right-5 w-12 h-12 flex justify-center items-center rounded-full bg-accent-color text-white ">
            20%
          </span>
        )}
      </article>
    </>
  );
};

export default ProductCard;

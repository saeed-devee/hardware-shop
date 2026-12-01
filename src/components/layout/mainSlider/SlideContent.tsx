import { FaShoppingCart } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import type { SlideProductProps } from "../../../types/types";

const SlideContent = ({
  image,
  title,
  subTitle,
  description,
}: SlideProductProps) => {
  return (
    <article className="flex items-center">
      <div className="shrink">
        <img
          src={image}
          alt={title}
          className="slide-image w-180 h-full object-contain"
        />
      </div>
      <div className="shrink space-y-2 max-w-lg">
        <h1 className="slide-subtitle font-yekanThin text-5xl">{subTitle}</h1>
        <h2 className="slide-title font-bold text-5xl">{title}</h2>
        <p className="slide-description line-clamp-2 text-sm">{description}</p>
        <div className="flex gap-x-4 mt-7">
          <button className="slide-button flex items-center gap-x-2 bg-violet-600 text-white p-2 font-semibold text-sm rounded transition-colors hover:text-violet-600 hover:bg-white">
            <FaShoppingCart size={18} /> الان بخر
          </button>
          <button className="slide-button flex items-center gap-x-2 p-2 font-semibold text-sm border border-gray-700 bg-transparent rounded transition-colors hover:bg-white hover:text-gray-800">
            <FaPlus size={18} /> مشاهده بیشتر
          </button>
        </div>
      </div>
    </article>
  );
};

export default SlideContent;

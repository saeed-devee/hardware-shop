import { useState, useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { animateSlide } from "./MainSlider.animations";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";

import { sliderData } from "../../../sliderData/sliderData";
import SlideContent from "./SlideContent";

gsap.registerPlugin(useGSAP);

const MainSlider = () => {
  const containerRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const activeSlide = containerRef.current?.querySelector(
        ".swiper-slide-active",
      );

      if (activeSlide instanceof HTMLElement) {
        animateSlide({ slide: activeSlide });
      }
    },
    {
      scope: containerRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    },
  );

  return (
    <main ref={containerRef} className="relative max-h-200">
      <Swiper
        className="products-swiper h-full"
        modules={[Autoplay, Pagination, Navigation]}
        slidesPerView={1}
        navigation={{ nextEl: ".nextNav", prevEl: ".prevNav" }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: true,
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        onSlideChangeTransitionStart={(swiper) =>
          setActiveIndex(swiper.realIndex)
        }
      >
        {sliderData.map((slide) => (
          <SwiperSlide className="" key={slide.id}>
            <SlideContent {...slide} />
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="nextNav absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-800 bg-white/70 hover:bg-white p-2 rounded-full shadow-md transition">
        <FaChevronLeft size={20} />
      </button>
      <button className="prevNav absolute right-3 top-1/2 z-10 -translate-y-1/2 text-gray-800 bg-white/70 hover:bg-white p-2 rounded-full shadow-md transition">
        <FaChevronRight size={20} />
      </button>
    </main>
  );
};

export default MainSlider;

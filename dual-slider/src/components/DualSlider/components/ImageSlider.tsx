import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Mousewheel } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import styles from "../styles/ImageSlider.module.css";
import { ImageSliderProps } from "../types";

import gsap from "gsap";

export default function ImageSlider({
  slides,
  onSlideChange,
  swiperRef,
}: ImageSliderProps) {
  const animateSlide = (swiper: SwiperType) => {
    const activeSlide = swiper.slides[swiper.activeIndex];

    if (!activeSlide) return;

    const wrapper = activeSlide.querySelector(
      `.${styles.wrapper}`
    ) as HTMLElement;

    if (!wrapper) return;

    gsap.killTweensOf(wrapper);

    gsap.set(wrapper, {
      clipPath: "inset(100% 0 0 0)",
    });

    gsap.to(wrapper, {
      clipPath: "inset(0% 0 0 0)",
      duration: 1,
      ease: "power2.out",
    });
  };

  return (
    <Swiper
      modules={[Autoplay, Keyboard, Mousewheel]}
      slidesPerView={1}
      spaceBetween={30}
      loop
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      keyboard={{
        enabled: true,
      }}
      mousewheel={{
        enabled: true,
      }}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;

        // Animate first slide
        requestAnimationFrame(() => animateSlide(swiper));
      }}
      onSlideChange={(swiper) => {
        onSlideChange(swiper.realIndex);
        animateSlide(swiper);
      }}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className={styles.wrapper}>
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className={styles.image}
              priority={slide.id === 1}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
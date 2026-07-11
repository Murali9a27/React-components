import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styles from "../styles/ImageSlider.module.css";
import { ImageSliderProps } from "../types";

export default function ImageSlider({
  slides,
  onSlideChange,
  swiperRef,
}: ImageSliderProps) {
  return (
    <Swiper
      spaceBetween={30}
      slidesPerView={1}
      loop
      onSlideChange={(swiper) => onSlideChange(swiper.realIndex)}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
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
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, Mousewheel } from "swiper/modules";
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
      modules={[Autoplay, Keyboard]}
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

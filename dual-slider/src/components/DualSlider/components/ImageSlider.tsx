import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
<<<<<<< HEAD
=======

import "swiper/css";

>>>>>>> 42a2448 (feat: synchronize text and image sliders)
import styles from "../styles/ImageSlider.module.css";
import { ImageSliderProps } from "../types";

export default function ImageSlider({
<<<<<<< HEAD
slides,
}: ImageSliderProps) {

return (
  <Swiper spaceBetween={30} slidesPerView={1} >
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

=======
  slides,
  onSlideChange,
}: ImageSliderProps) {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={30}
      speed={1000}
      loop
      onSlideChange={(swiper) => {
        onSlideChange(swiper.realIndex);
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
>>>>>>> 42a2448 (feat: synchronize text and image sliders)
}
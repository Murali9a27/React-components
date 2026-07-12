"use client";

import { useState, useRef } from "react";

import { slides } from "@/data/slides";
import styles from "./styles/DualSlider.module.css";

import TextSlider from "./components/TextSlider";
import ImageSlider from "./components/ImageSlider";
import Navigation from "./components/Navigation";
import Counter from "./components/Counter";
import ProgressBar from "./components/ProgressBar";
import type { Swiper as SwiperType } from "swiper";

export default function DualSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const currentSlide = slides[activeSlide];

  const handleSlideChange = (index: number) => {
    setActiveSlide(index);
  };

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <TextSlider slide={currentSlide} />
          </div>

          <div className={`${styles.right} relative h-[500px] w-full`}>
            <ImageSlider
              slides={slides}
              onSlideChange={handleSlideChange}
              swiperRef={swiperRef}
            />
          </div>
        </div>

        <div className={styles.bottom}>
          <ProgressBar current={activeSlide} total={slides.length}/>

          <Counter current={activeSlide + 1} total={slides.length} />

          <Navigation onPrev={handlePrev} onNext={handleNext} />
        </div>
      </div>
    </section>
  );
}

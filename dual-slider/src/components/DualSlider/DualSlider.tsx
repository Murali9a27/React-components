"use client";

import { slides } from "@/data/slides";
import styles from "./styles/DualSlider.module.css";

import TextSlider from "./components/TextSlider";
import ImageSlider from "./components/ImageSlider";
import Navigation from "./components/Navigation";
import Counter from "./components/Counter";
import ProgressBar from "./components/ProgressBar";
import { useState } from "react";

export default function DualSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = slides[activeSlide];
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <TextSlider slide={currentSlide} />
          </div>

          <div className={`${styles.right} relative h-[500px] w-full`}>
            <ImageSlider slide={currentSlide} />
          </div>
        </div>

        <div className={styles.bottom}>
          <ProgressBar />

          <Counter current={activeSlide + 1} total={slides.length} />

          <Navigation />
        </div>
      </div>
    </section>
  );
}

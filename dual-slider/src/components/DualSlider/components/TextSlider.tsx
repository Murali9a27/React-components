import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "../styles/TextSlider.module.css";
import { TextSliderProps } from "../types";

export default function TextSlider({ slide }: TextSliderProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  useGSAP(
    () => {
      gsap.from(".animate-item", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });
    },
    {
      scope: contentRef,
      dependencies: [slide],
    },
  );
  return (
    <div ref={contentRef} className={`${styles.wrapper} animate-item`}>
      <span className={styles.label}>Featured Case Study</span>

      <h1 className={`${styles.title} animate-item`}>{slide.title}</h1>

      <p className={`${styles.description} animate-item`}>
        {slide.description}
      </p>

      <a href={slide.buttonLink} className={`${styles.button} animate-item`}>
        {slide.buttonText}
      </a>
    </div>
  );
}

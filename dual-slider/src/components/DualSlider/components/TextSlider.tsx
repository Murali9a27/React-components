import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "../styles/TextSlider.module.css";
import { TextSliderProps } from "../types";

export default function TextSlider({ slide }: TextSliderProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descriptionRef = useRef<HTMLParagraphElement | null>(null);
  const buttonRef = useRef<HTMLAnchorElement | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.addLabel("contentStart");
      
      tl.from(titleRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
      }, "contentStart")
        .from(
          descriptionRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: "power2.out",
          },
          "contentStart+=0.5",
        )
        .from(
          buttonRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: "power2.out",
          },
          "contentStart+=1",
        );
    },
    {
      scope: contentRef,
      dependencies: [slide],
    },
  );
  return (
    <div ref={contentRef} className={styles.wrapper}>
      <span className={styles.label}>Featured Case Study</span>

      <h1 ref={titleRef} className={styles.title}>
        {slide.title}
      </h1>

      <p ref={descriptionRef} className={styles.description}>
        {slide.description}
      </p>

      <a
        ref={buttonRef}
        href={slide.buttonLink}
        className={`${styles.button} animate-item`}
      >
        {slide.buttonText}
      </a>
    </div>
  );
}

import styles from "../styles/TextSlider.module.css";
import { TextSliderProps } from "../types";

export default function TextSlider({ slide }: TextSliderProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>
        Featured Case Study
      </span>

      <h1 className={styles.title}>
        {slide.title}
      </h1>

      <p className={styles.description}>
        {slide.description}
      </p>

      <a
        href={slide.buttonLink}
        className={styles.button}
      >
        {slide.buttonText}
      </a>
    </div>
  );
}
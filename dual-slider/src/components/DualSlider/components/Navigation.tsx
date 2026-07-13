// Prev/Next buttons

import { NavigationProps } from "../types";
import styles from "../styles/Navigation.module.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Navigation({
  onPrev,
  onNext,
}: NavigationProps) {
  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.button}
        onClick={onPrev}
        aria-label="Previous Slide"
      >
        <ArrowLeft size={20} strokeWidth={2} />
      </button>

      <button
        type="button"
        className={styles.button}
        onClick={onNext}
        aria-label="Next Slide"
      >
        <ArrowRight size={20} strokeWidth={2} />
      </button>
    </div>
  );
}
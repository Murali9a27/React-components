// Prev/Next buttons

import { NavigationProps } from "../types";
import styles from "../styles/Navigation.module.css";

export default function Navigation({
  onPrev,
  onNext,
}: NavigationProps) {
  return (
    <div className={styles.wrapper}>
      <button
        className={styles.button}
        onClick={onPrev}
      >
        Previous
      </button>

      <button
        className={styles.button}
        onClick={onNext}
      >
        Next
      </button>
    </div>
  );
}
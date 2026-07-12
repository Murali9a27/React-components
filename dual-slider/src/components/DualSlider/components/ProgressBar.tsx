// Progress indicator
import { ProgressBarProps } from "../types";
import styles from "../styles/ProgressBar.module.css";

export default function ProgressBar({
  current,
  total,
}: ProgressBarProps) {
  const percentage = ((current + 1) / total) * 100;

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.fill}
        style={{
          width: `${percentage}%`,
        }}
      />
    </div>
  );
}
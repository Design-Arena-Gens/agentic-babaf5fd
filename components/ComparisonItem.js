import styles from "@/styles/Home.module.css";

export default function ComparisonItem({ title, score, blurb, signal }) {
  const signalClass =
    signal?.tone === "warning"
      ? `${styles.signal} ${styles.signalWarning}`
      : styles.signal;

  return (
    <div className={styles.comparisonItem}>
      <div className={styles.comparisonHeader}>
        <span className={styles.comparisonTitle}>{title}</span>
        <span className={styles.comparisonScore}>{score}</span>
      </div>
      <p className={styles.comparisonBlurb}>{blurb}</p>
      {signal && <span className={signalClass}>{signal.label}</span>}
    </div>
  );
}

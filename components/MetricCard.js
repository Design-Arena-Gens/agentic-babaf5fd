import styles from "@/styles/Home.module.css";

export default function MetricCard({ title, value, trend, tone }) {
  const trendClass =
    tone === "positive"
      ? styles.trendPositive
      : tone === "alert"
      ? styles.trendNeutral
      : "";

  return (
    <div className={styles.metricCard}>
      <span className={styles.metricTitle}>{title}</span>
      <span className={styles.metricValue}>{value}</span>
      <span className={`${styles.metricTrend} ${trendClass || ""}`}>{trend}</span>
    </div>
  );
}

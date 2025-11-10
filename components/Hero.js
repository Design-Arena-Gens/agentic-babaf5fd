import { motion } from "framer-motion";
import styles from "@/styles/Home.module.css";

const headlineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const badgeVariants = {
  hidden: { opacity: 0, y: -18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const metricsVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.4, duration: 0.7, ease: "easeOut" }
  }
};

export default function Hero({ metrics, onPrimaryAction }) {
  return (
    <div className={styles.hero}>
      <motion.div
        className={styles.heroHeader}
        initial="hidden"
        animate="visible"
        variants={headlineVariants}
      >
        <motion.span className={styles.badge} variants={badgeVariants}>
          Dominant Intelligence
        </motion.span>
        <h1 className={styles.headline}>
          Radical clarity on why <span>this AI agent</span> outruns the rest.
        </h1>
        <p className={styles.subheadline}>
          Built to orchestrate complex decisions and translate them into action.
          Adaptive, transparent, and relentlessly optimized for outcomes.
        </p>
        <div className={styles.actions}>
          <button className={styles.primaryButton} onClick={onPrimaryAction}>
            Launch Capability Trial
          </button>
          <button className={styles.secondaryButton}>
            Request Comparative Audit
          </button>
        </div>
      </motion.div>
      <motion.div
        className={styles.metrics}
        initial="hidden"
        animate="visible"
        variants={metricsVariants}
      >
        {metrics}
      </motion.div>
    </div>
  );
}

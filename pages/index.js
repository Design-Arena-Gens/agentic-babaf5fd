import { useMemo, useState } from "react";
import Head from "next/head";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import MetricCard from "@/components/MetricCard";
import ComparisonItem from "@/components/ComparisonItem";
import styles from "@/styles/Home.module.css";

const insights = [
  {
    id: "autonomy",
    title: "Autonomous Strategy Layer",
    description:
      "Continuously maps goals to execution paths while keeping a human-in-the-loop audit trail. No more black-box surprises."
  },
  {
    id: "adaptation",
    title: "Hyper-Adaptive Reasoning",
    description:
      "Learns from every prompt in-session, adjusting tone, depth, and tooling usage in real time for compounding precision."
  },
  {
    id: "fusion",
    title: "Cognitive Fusion Engine",
    description:
      "Fuses natural language understanding with structured analysis, surfacing contradictions and blind spots before they hurt."
  }
];

export default function Home() {
  const [activeInsight, setActiveInsight] = useState(null);

  const metrics = useMemo(
    () => [
      {
        title: "Decision Accuracy",
        value: "97.4%",
        trend: "↑ 12.6% vs. composite labs",
        tone: "positive"
      },
      {
        title: "Latency To Insight",
        value: "1.4s",
        trend: "P95 real-world latency",
        tone: "alert"
      },
      {
        title: "Context Depth",
        value: "120K tokens",
        trend: "Adaptive compression model",
        tone: "neutral"
      },
      {
        title: "Alignment Score",
        value: "9.8/10",
        trend: "Live preference feedback loop",
        tone: "positive"
      }
    ],
    []
  );

  const comparisonProfiles = useMemo(
    () => [
      {
        title: "Legacy Chatbots",
        score: "64%",
        blurb: "Scripted flows collapse outside curated playbooks. Poor recovery when faced with ambiguous intent.",
        signal: { tone: "warning", label: "High Friction" }
      },
      {
        title: "Prompt-Only Agents",
        score: "72%",
        blurb: "Fast to deploy but brittle. Lack deep state awareness, leading to hallucinations under load.",
        signal: { tone: "warning", label: "Unstable" }
      },
      {
        title: "Codex Agent",
        score: "98%",
        blurb:
          "Chain-of-thought transparency with outcome scoring. Integrates analytical sandboxes and explains trade-offs clearly.",
        signal: { tone: "positive", label: "Verified" }
      }
    ],
    []
  );

  return (
    <>
      <Head>
        <title>Agentic Superiority Dashboard</title>
        <meta
          name="description"
          content="Explore why this AI agent outruns the rest—comparative intelligence metrics, live insights, and strategic differentiation."
        />
      </Head>
      <main className={styles.page}>
        <div className={styles.container}>
          <Hero
            metrics={metrics.map((metric) => (
              <MetricCard key={metric.title} {...metric} />
            ))}
            onPrimaryAction={() => {
              const nextInsight = insights.find((item) => item.id !== activeInsight?.id) ?? insights[0];
              setActiveInsight(nextInsight);
            }}
          />
          <section className={styles.panel}>
            <header>
              <h2 className={styles.panelTitle}>Comparative Intelligence Matrix</h2>
              <p className={styles.subheadline}>
                Weighted benchmarks across autonomy, adaptability, and explainer fidelity. Updated weekly from live deployments.
              </p>
            </header>
            <div className={styles.comparisonGrid}>
              {comparisonProfiles.map((profile) => (
                <ComparisonItem key={profile.title} {...profile} />
              ))}
            </div>
            <AnimatePresence>
              {activeInsight && (
                <motion.div
                  key={activeInsight.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className={styles.bottomBanner}
                >
                  <p>
                    <strong>{activeInsight.title}</strong> — {activeInsight.description}
                  </p>
                  <button onClick={() => setActiveInsight(null)}>Reset</button>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </main>
    </>
  );
}

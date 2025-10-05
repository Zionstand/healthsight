import type { Metadata } from "next";
import QualityImprovementClient from "@/components/quality-improvement/QualityImprovementClient";

export const metadata: Metadata = {
  title: "Quality Improvement | HealthSight - SafeCare Assessment",
  description: "SafeCare Quality Improvement Assessment for Primary Health Care facilities",
};

export default function QualityImprovementPage() {
  return <QualityImprovementClient />;
}

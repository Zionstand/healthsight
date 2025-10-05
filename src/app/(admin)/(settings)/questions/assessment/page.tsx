import { Metadata } from "next";
import AssessmentQuestionsClient from "@/components/assessment/AssessmentQuestionsClient";

export const metadata: Metadata = {
  title: "Assessment Questions | HealthSight",
  description: "Manage assessment questions and structure",
};

export default function AssessmentQuestionsPage() {
  return <AssessmentQuestionsClient />;
}

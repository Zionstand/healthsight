import { Metadata } from "next";
import PHCsListClient from "./PHCsListClient";

export const metadata: Metadata = {
  title: "PHCs Management | HealthSight",
  description: "Manage Primary Health Centers",
};

export default function PHCsPage() {
  return <PHCsListClient />;
}

import { Metadata } from "next";
import DistrictsListClient from "@/components/districts/DistrictsListClient";

export const metadata: Metadata = {
  title: "Districts Management | HealthSight",
  description: "Manage Health Districts",
};

export default function DistrictsPage() {
  return <DistrictsListClient />;
}

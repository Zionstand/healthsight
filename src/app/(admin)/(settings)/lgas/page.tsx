import { Metadata } from "next";
import LGAsListClient from "@/components/lgas/LGAsListClient";

export const metadata: Metadata = {
  title: "LGAs Management | HealthSight",
  description: "Manage Local Government Areas",
};

export default function LGAsPage() {
  return <LGAsListClient />;
}

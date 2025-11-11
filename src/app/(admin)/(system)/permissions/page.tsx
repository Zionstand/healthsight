import { Metadata } from "next";
import PermissionsListClient from "@/components/permissions/PermissionsListClient";

export const metadata: Metadata = {
  title: "Permissions | HealthSight",
  description: "View system permissions",
};

export default function PermissionsPage() {
  return <PermissionsListClient />;
}

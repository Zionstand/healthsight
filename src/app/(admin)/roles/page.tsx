import { Metadata } from "next";
import RolesListClient from "./RolesListClient";

export const metadata: Metadata = {
  title: "Roles Management | HealthSight",
  description: "Manage user roles and permissions",
};

export default function RolesPage() {
  return <RolesListClient />;
}

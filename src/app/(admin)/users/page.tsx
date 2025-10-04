import { Metadata } from "next";
import UsersListClient from "./UsersListClient";

export const metadata: Metadata = {
  title: "Users Management | HealthSight",
  description: "Manage users, approvals, and permissions",
};

export default function UsersPage() {
  return <UsersListClient />;
}

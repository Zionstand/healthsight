"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import HealthMetrics from "@/components/health/HealthMetrics";
import AssessmentCard from "@/components/health/AssessmentCard";
import QualityImprovementCard from "@/components/health/QualityImprovementCard";
import DistrictOverview from "@/components/health/DistrictOverview";
import UserWelcome from "@/components/health/UserWelcome";

export default function HealthDashboard() {
  const { user, isLoading } = useAuth();

  const currentUser = user;
  const isDirector = currentUser?.role?.name === "director";

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <UserWelcome user={currentUser} />

      {/* Director Assessment Mode */}
      {isDirector && (
        <>
          <AssessmentCard />
          <QualityImprovementCard />
        </>
      )}

      {/* Health Metrics */}
      <HealthMetrics userRole={currentUser?.role?.name} />

      {/* District Overview / Upcoming Appointments */}
      <DistrictOverview userRole={currentUser?.role?.name} />
    </div>
  );
}

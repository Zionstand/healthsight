"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface HealthMetricsProps {
  userRole: string | undefined;
}

interface MetricCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  bgColor?: string;
}

function MetricCard({ icon, value, label, bgColor = "bg-blue-600" }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
          </div>
          <div className={`rounded-full p-3 ${bgColor}`}>
            <div className="h-6 w-6 text-white">{icon}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HealthMetrics({ userRole }: HealthMetricsProps) {
  const isDirector = true //userRole === "director";

  // Mock data - would come from API
  const directorStats = {
    totalPhcs: 12,
    completedAssessments: 8,
    pendingAssessments: 4,
    thisWeekCount: 3,
  };

  const generalMetrics = isDirector
    ? [
        { value: 0, label: "Total Patients Today" },
        { value: 0, label: "District Appointments" },
        { value: 0, label: "Active PHCs" },
        { value: 0, label: "Emergency Cases" },
      ]
    : [
        { value: 0, label: "Patients Today" },
        { value: 0, label: "Scheduled Appointments" },
        { value: 0, label: "Tasks Pending" },
        { value: 0, label: "Emergency Cases" },
      ];

  return (
    <div className="space-y-6">
      {/* Director Statistics */}
      {isDirector && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            }
            value={directorStats.totalPhcs}
            label="PHCs in District"
            bgColor="bg-blue-600"
          />
          <MetricCard
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            value={directorStats.completedAssessments}
            label="Completed This Month"
            bgColor="bg-green-600"
          />
          <MetricCard
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            value={directorStats.pendingAssessments}
            label="Pending Assessments"
            bgColor="bg-yellow-600"
          />
          <MetricCard
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            }
            value={directorStats.thisWeekCount}
            label="This Week"
            bgColor="bg-purple-600"
          />
        </div>
      )}

      {/* General Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {generalMetrics.map((metric, index) => (
          <MetricCard
            key={index}
            icon={
              index === 0 ? (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              ) : index === 1 ? (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              ) : index === 2 ? (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  />
                </svg>
              ) : (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              )
            }
            value={metric.value}
            label={metric.label}
            bgColor={
              index === 0
                ? "bg-blue-600"
                : index === 1
                ? "bg-green-600"
                : index === 2
                ? "bg-yellow-600"
                : "bg-red-600"
            }
          />
        ))}
      </div>
    </div>
  );
}
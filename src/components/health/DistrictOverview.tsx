"use client";

import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface DistrictOverviewProps {
  userRole: string | undefined;
}

export default function DistrictOverview({ userRole }: DistrictOverviewProps) {
  const isDirector = true // userRole === "director";

  // Mock data - would come from API
  const districtData = [
    {
      name: "Central PHC Ibadan",
      type: "Primary facility",
      status: "Active",
      lastAssessment: "2 days ago",
      period: "Q3 2024",
      statusColor: "bg-green-100 text-green-800",
    },
    {
      name: "Agodi PHC",
      type: "Secondary facility",
      status: "Pending",
      lastAssessment: "1 week ago",
      period: "Q2 2024",
      statusColor: "bg-yellow-100 text-yellow-800",
    },
    {
      name: "Mokola PHC",
      type: "Primary facility",
      status: "Active",
      lastAssessment: "Yesterday",
      period: "Q3 2024",
      statusColor: "bg-green-100 text-green-800",
    },
  ];

  const appointmentData = [
    {
      time: "10:00 AM",
      date: "Today",
      patient: "Femi Adeyeye",
      id: "PT001",
      reason: "Routine Checkup",
      type: "General consultation",
    },
    {
      time: "11:30 AM",
      date: "Today",
      patient: "Jane Smith",
      id: "PT002",
      reason: "Follow-up",
      type: "Post-treatment review",
    },
    {
      time: "2:00 PM",
      date: "Today",
      patient: "Mike Johnson",
      id: "PT003",
      reason: "Vaccination",
      type: "Immunization schedule",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {isDirector ? "District Overview" : "Upcoming Appointments"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 dark:border-gray-700">
            <tr>
              {isDirector ? (
                <>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">PHC</th>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">Status</th>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">Last Assessment</th>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">Actions</th>
                </>
              ) : (
                <>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">Time</th>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">Patient</th>
                  <th className="pb-3 font-medium text-gray-900 dark:text-white">Reason</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {isDirector
              ? districtData.map((phc, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{phc.name}</p>
                        <p className="text-gray-600 dark:text-gray-400">{phc.type}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${phc.statusColor}`}
                      >
                        {phc.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <div>
                        <p className="text-gray-900 dark:text-white">{phc.lastAssessment}</p>
                        <p className="text-gray-600 dark:text-gray-400">{phc.period}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex gap-2">
                        <Link
                          href="/assessments"
                          className="inline-flex items-center gap-1 rounded bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-200"
                        >
                          <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                            />
                          </svg>
                          Standard
                        </Link>
                        <Link
                          href="/quality-improvement"
                          className="inline-flex items-center gap-1 rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-200"
                        >
                          <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                            />
                          </svg>
                          Quality
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              : appointmentData.map((appointment, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{appointment.time}</p>
                        <p className="text-gray-600 dark:text-gray-400">{appointment.date}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{appointment.patient}</p>
                        <p className="text-gray-600 dark:text-gray-400">ID: {appointment.id}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <p className="text-gray-900 dark:text-white">{appointment.reason}</p>
                        <p className="text-gray-600 dark:text-gray-400">{appointment.type}</p>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        </div>
      </CardContent>
    </Card>
  );
}
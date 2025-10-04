"use client";

import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function AssessmentCard() {
  // Mock session data - would come from state management
  const hasSelectedLocation = false; // session('assessment_location_selected')
  const currentDistrict = "Ibadan North";
  const currentPhc = "Central PHC";
  const currentQuarter = "Q3";
  const currentYear = "2024";

  return (
    <Card className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white shadow-lg border-0">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <div className="mb-3 flex items-center gap-2">
            <svg
              className="h-6 w-6 animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <h2 className="text-xl font-semibold">Director Assessment Mode</h2>
          </div>
          <p className="mb-2 text-blue-100">
            Conduct assessments for any PHC in your district
          </p>
          <p className="text-sm text-blue-200">
            <svg
              className="mr-1 inline h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Select location and assessment period for comprehensive tracking
          </p>
          {hasSelectedLocation && (
            <div className="mt-3 text-sm">
              <p className="text-blue-200">
                Current: {currentQuarter} {currentYear} - {currentDistrict} /{" "}
                {currentPhc}
              </p>
            </div>
          )}
        </div>
        <div className="flex-shrink-0">
          <Link
            href="/assessments"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 transition-all hover:bg-gray-50 hover:shadow-md"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {hasSelectedLocation ? "Continue Assessment" : "Select PHC & Start Assessment"}
          </Link>
        </div>
      </div>
    </Card>
  );
}
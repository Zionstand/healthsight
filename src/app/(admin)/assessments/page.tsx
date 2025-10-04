"use client";

import React from "react";
import AssessmentWorkflow from "@/components/assessment/AssessmentWorkflow";

export default function AssessmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            PHC Assessments
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Conduct assessments for Primary Health Care facilities
          </p>
        </div>
      </div>

      <AssessmentWorkflow />
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { qualityApi, SafeCareAssessment } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import SafeCareAssessmentForm from "@/components/health/SafeCareAssessmentForm";
import { PlusIcon, CheckIcon } from "@/icons/index";

export default function QualityImprovementClient() {
  const [showForm, setShowForm] = useState(false);
  const [recentAssessments, setRecentAssessments] = useState<SafeCareAssessment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecentAssessments();
  }, []);

  const fetchRecentAssessments = async () => {
    setLoading(true);
    const response = await qualityApi.getSafecareHistory();
    if (response.success && response.data) {
      setRecentAssessments(response.data.slice(0, 10)); // Get last 10 assessments
    }
    setLoading(false);
  };

  const handleSubmit = async (data: SafeCareAssessment) => {
    const response = await qualityApi.submitSafecareAssessment(data);
    if (response.success) {
      alert("SafeCare assessment submitted successfully!");
      setShowForm(false);
      fetchRecentAssessments();
    } else {
      alert("Error submitting assessment: " + (response.error || "Unknown error"));
    }
  };

  const getComplianceColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600 dark:text-green-400";
    if (percentage >= 60) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getComplianceStatus = (percentage: number) => {
    if (percentage >= 80) return { label: "Excellent", color: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300" };
    if (percentage >= 60) return { label: "Good", color: "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300" };
    if (percentage >= 40) return { label: "Fair", color: "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-300" };
    return { label: "Needs Improvement", color: "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-300" };
  };

  if (showForm) {
    return (
      <SafeCareAssessmentForm
        onSubmit={handleSubmit}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            SafeCare Quality Improvement
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Conduct quality improvement assessments for PHC facilities
          </p>
        </div>
      </div>

      {/* Start Assessment Card */}
      <Card>
        <CardContent className="py-12">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <svg
                className="h-8 w-8 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
              SafeCare Quality Assessment
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Conduct a comprehensive quality improvement assessment covering 12 sections with 115+ standards
              to measure and improve healthcare quality in PHC facilities.
            </p>
            <div className="mt-6">
              <Button onClick={() => setShowForm(true)} className="bg-green-600 hover:bg-green-700">
                <PlusIcon className="h-5 w-5 mr-2" />
                Start SafeCare Assessment
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Assessments */}
      <Card className="bg-white">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">
            Recent Quality Assessments
          </h2>
        </div>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 text-center text-gray-500">Loading assessments...</div>
          ) : recentAssessments.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No assessments found. Start your first SafeCare assessment!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-6 py-3 font-medium text-gray-900 dark:text-white">
                      Assessment Date
                    </th>
                    <th className="px-6 py-3 font-medium text-gray-900 dark:text-white">
                      Questions Answered
                    </th>
                    <th className="px-6 py-3 font-medium text-gray-900 dark:text-white">
                      Compliance Score
                    </th>
                    <th className="px-6 py-3 font-medium text-gray-900 dark:text-white">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {recentAssessments.map((assessment, index) => {
                    const percentage = parseFloat(assessment.compliance_percentage);
                    const status = getComplianceStatus(percentage);
                    return (
                      <tr
                        key={assessment.id || index}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <td className="px-6 py-4 text-gray-900 dark:text-white">
                          {new Date(assessment.assessment_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                          {assessment.total_questions} questions
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-medium ${getComplianceColor(percentage)}`}>
                            {percentage.toFixed(1)}%
                          </span>
                          <div className="mt-1 h-2 w-32 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                percentage >= 80
                                  ? "bg-green-600"
                                  : percentage >= 60
                                  ? "bg-yellow-600"
                                  : "bg-red-600"
                              }`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Assessment Stats */}
      {recentAssessments.length > 0 && (
        <div className="grid gap-6 md:grid-cols-4">
          <Card>
            <CardContent className="py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {recentAssessments.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Total Assessments
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {recentAssessments.reduce((sum, a) => sum + a.fully_compliant_count, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Fully Compliant
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {recentAssessments.reduce((sum, a) => sum + a.partially_compliant_count, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Partially Compliant
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="py-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {recentAssessments.reduce((sum, a) => sum + a.not_compliant_count, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Not Compliant
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

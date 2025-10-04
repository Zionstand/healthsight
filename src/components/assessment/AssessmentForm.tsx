"use client";

import React, { useState } from "react";
import { LocationData } from "./AssessmentWorkflow";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface AssessmentFormProps {
  locationData: LocationData;
  onBack: () => void;
}

// Mock assessment questions - would come from API
const mockQuestions = [
  {
    id: "1",
    question: "Are vaccines stored at appropriate temperatures?",
    type: "yes_no",
    section: "Immunization Services",
  },
  {
    id: "2",
    question: "Is there a functional cold chain system in place?",
    type: "yes_no",
    section: "Immunization Services",
  },
  {
    id: "3",
    question: "Describe the current state of medical equipment:",
    type: "text",
    section: "Infrastructure",
  },
  {
    id: "4",
    question: "Are essential drugs available and properly stored?",
    type: "yes_no",
    section: "Pharmacy Services",
  },
  {
    id: "5",
    question: "Comments on staff availability and training:",
    type: "text",
    section: "Human Resources",
  },
];

export default function AssessmentForm({
  locationData,
  onBack,
}: AssessmentFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentSection, setCurrentSection] = useState("Immunization Services");

  const sections = Array.from(new Set(mockQuestions.map((q) => q.section)));
  const sectionQuestions = mockQuestions.filter((q) => q.section === currentSection);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if all questions in current section are answered
    const unanswered = sectionQuestions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0) {
      alert(`Please answer all questions in the ${currentSection} section.`);
      return;
    }

    // Move to next section or submit
    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex < sections.length - 1) {
      setCurrentSection(sections[currentIndex + 1]);
    } else {
      // All sections completed - submit assessment
      alert("Assessment completed successfully!");
      console.log("Assessment data:", { locationData, answers });
    }
  };

  const goToPreviousSection = () => {
    const currentIndex = sections.indexOf(currentSection);
    if (currentIndex > 0) {
      setCurrentSection(sections[currentIndex - 1]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Location Banner */}
      <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-blue-600 p-2 text-white">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-gray-900 dark:text-white">
              Currently Assessing: {locationData.phc?.name}
            </h3>
            <div className="mt-1 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>District: {locationData.district?.name}</span>
              <span>LGA: {locationData.lga?.name}</span>
              <span>Period: {locationData.quarter} {locationData.year}</span>
            </div>
          </div>
          <button
            onClick={onBack}
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Section Progress */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{currentSection}</CardTitle>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Section {sections.indexOf(currentSection) + 1} of {sections.length}
            </span>
          </div>
        </CardHeader>
        <CardContent>

        {/* Section Navigation */}
        <div className="mb-6 flex flex-wrap gap-2">
          {sections.map((section, index) => {
            const isCompleted = mockQuestions
              .filter((q) => q.section === section)
              .every((q) => answers[q.id]);
            const isCurrent = section === currentSection;

            return (
              <button
                key={section}
                onClick={() => setCurrentSection(section)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isCurrent
                    ? "bg-blue-600 text-white"
                    : isCompleted
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                }`}
              >
                {section}
              </button>
            );
          })}
        </div>

        {/* Assessment Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {sectionQuestions.map((question) => (
            <div
              key={question.id}
              className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
            >
              <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                {question.question}
              </h3>

              {question.type === "yes_no" ? (
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={question.id}
                      value="yes"
                      checked={answers[question.id] === "yes"}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      className="mr-2 h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name={question.id}
                      value="no"
                      checked={answers[question.id] === "no"}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      className="mr-2 h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    No
                  </label>
                </div>
              ) : (
                <textarea
                  value={answers[question.id] || ""}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  rows={3}
                  placeholder="Enter your response here..."
                />
              )}
            </div>
          ))}

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={goToPreviousSection}
              disabled={sections.indexOf(currentSection) === 0}
              className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Previous Section
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {sections.indexOf(currentSection) === sections.length - 1
                ? "Complete Assessment"
                : "Next Section"}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </form>
        </CardContent>
      </Card>
    </div>
  );
}
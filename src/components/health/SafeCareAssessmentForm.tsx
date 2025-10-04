"use client";

import { useState, useEffect } from "react";
import { safeCareQuestions, complianceOptions } from "@/lib/safecare-questions";
import { District, LGA, PHC, locationApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import Label from "@/components/form/Label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckIcon, CloseLineIcon } from "@/icons/index";

interface SafeCareAssessmentFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function SafeCareAssessmentForm({
  onSubmit,
  onCancel,
}: SafeCareAssessmentFormProps) {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [districts, setDistricts] = useState<District[]>([]);
  const [lgas, setLGAs] = useState<LGA[]>([]);
  const [phcs, setPHCs] = useState<PHC[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");
  const [selectedPHC, setSelectedPHC] = useState("");
  const [assessmentDate, setAssessmentDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    fetchDistricts();
  }, []);

  useEffect(() => {
    if (selectedDistrict) {
      fetchLGAs(selectedDistrict);
    }
  }, [selectedDistrict]);

  useEffect(() => {
    if (selectedLGA) {
      fetchPHCs(selectedLGA);
    }
  }, [selectedLGA]);

  const fetchDistricts = async () => {
    const response = await locationApi.getDistricts();
    if (response.success && response.data) {
      setDistricts(response.data);
    }
  };

  const fetchLGAs = async (districtId: string) => {
    const response = await locationApi.getLGAs(districtId);
    if (response.success && response.data) {
      setLGAs(response.data);
    }
  };

  const fetchPHCs = async (lgaId: string) => {
    const response = await locationApi.getPHCs(lgaId);
    if (response.success && response.data) {
      setPHCs(response.data);
    }
  };

  const handleQuestionChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getCurrentSectionProgress = () => {
    const section = safeCareQuestions[currentSection];
    const answered = section.questions.filter((q) => formData[q.field]).length;
    return (answered / section.questions.length) * 100;
  };

  const handleNext = () => {
    if (currentSection < safeCareQuestions.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate compliance statistics
    let fullyCompliant = 0;
    let partiallyCompliant = 0;
    let notCompliant = 0;
    let notApplicable = 0;

    Object.values(formData).forEach((value) => {
      if (value === "Fully Compliant") fullyCompliant++;
      else if (value === "Partially Compliant") partiallyCompliant++;
      else if (value === "Not Compliant") notCompliant++;
      else if (value === "Not Applicable") notApplicable++;
    });

    const totalAnswered =
      fullyCompliant + partiallyCompliant + notCompliant + notApplicable;
    const compliancePercentage =
      totalAnswered > 0
        ? ((fullyCompliant + partiallyCompliant * 0.5) / totalAnswered) * 100
        : 0;

    const submissionData = {
      district_id: selectedDistrict,
      lga_id: selectedLGA,
      phc_id: selectedPHC,
      assessment_date: assessmentDate,
      total_questions: totalAnswered,
      fully_compliant_count: fullyCompliant,
      partially_compliant_count: partiallyCompliant,
      not_compliant_count: notCompliant,
      not_applicable_count: notApplicable,
      compliance_percentage: compliancePercentage.toFixed(2),
      ...formData,
    };

    onSubmit(submissionData);
  };

  const isLocationSelected = selectedDistrict && selectedLGA && selectedPHC;
  const section = safeCareQuestions[currentSection];
  const totalProgress =
    (Object.keys(formData).length /
      safeCareQuestions.reduce((acc, s) => acc + s.questions.length, 0)) *
    100;

  return (
    <div className="space-y-6">
      {/* Header with Progress */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>SafeCare Quality Assessment</CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Section {currentSection + 1} of {safeCareQuestions.length}
              </p>
            </div>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <CloseLineIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Overall Progress */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-gray-400">
                Overall Progress
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {totalProgress.toFixed(0)}%
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-600 transition-all duration-300"
                style={{ width: `${totalProgress}%` }}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Location Selection */}
          {!isLocationSelected && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="assessment_date">Assessment Date</Label>
                <input
                  type="date"
                  id="assessment_date"
                  value={assessmentDate}
                  onChange={(e) => setAssessmentDate(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <Label htmlFor="district">District</Label>
                <select
                  id="district"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select District</option>
                  {districts.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.name}
                    </option>
                  ))}
                </select>
              </div>

              {selectedDistrict && (
                <div>
                  <Label htmlFor="lga">LGA</Label>
                  <select
                    id="lga"
                    value={selectedLGA}
                    onChange={(e) => setSelectedLGA(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select LGA</option>
                    {lgas.map((lga) => (
                      <option key={lga.id} value={lga.id}>
                        {lga.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {selectedLGA && (
                <div>
                  <Label htmlFor="phc">PHC</Label>
                  <select
                    id="phc"
                    value={selectedPHC}
                    onChange={(e) => setSelectedPHC(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select PHC</option>
                    {phcs.map((phc) => (
                      <option key={phc.id} value={phc.id}>
                        {phc.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Questions Section */}
      {isLocationSelected && (
        <Card>
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
            <div className="mt-2">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  Section Progress
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {getCurrentSectionProgress().toFixed(0)}%
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${getCurrentSectionProgress()}%` }}
                />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              {section.questions.map((question) => (
                <div
                  key={question.id}
                  className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0"
                >
                  <Label className="text-base font-medium mb-3">
                    {question.id}. {question.label}
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                    {complianceOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() =>
                          handleQuestionChange(question.field, option.value)
                        }
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          formData[question.field] === option.value
                            ? option.color === "green"
                              ? "border-green-600 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"
                              : option.color === "yellow"
                              ? "border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300"
                              : option.color === "red"
                              ? "border-red-600 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"
                              : "border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                            : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation */}
      {isLocationSelected && (
        <div className="flex justify-between items-center">
          <Button
            onClick={handlePrevious}
            disabled={currentSection === 0}
            className="bg-gray-600 hover:bg-gray-700"
          >
            Previous Section
          </Button>

          <div className="text-sm text-gray-600 dark:text-gray-400">
            Section {currentSection + 1} of {safeCareQuestions.length}
          </div>

          {currentSection < safeCareQuestions.length - 1 ? (
            <Button onClick={handleNext}>Next Section</Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
              <CheckIcon className="h-5 w-5 mr-2" />
              Submit Assessment
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

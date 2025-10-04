"use client";

import React, { useState } from "react";
import LocationSelection from "./LocationSelection.tsx";
import AssessmentForm from "./AssessmentForm.tsx";

export interface LocationData {
  district: { id: string; name: string } | null;
  lga: { id: string; name: string } | null;
  phc: { id: string; name: string } | null;
  quarter: string;
  year: string;
}

export default function AssessmentWorkflow() {
  const [step, setStep] = useState<"location" | "assessment">("location");
  const [selectedLocation, setSelectedLocation] = useState<LocationData>({
    district: null,
    lga: null,
    phc: null,
    quarter: "",
    year: "",
  });

  const handleLocationSelected = (locationData: LocationData) => {
    setSelectedLocation(locationData);
    setStep("assessment");
  };

  const handleBackToLocation = () => {
    setStep("location");
  };

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center space-x-4">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
            step === "location"
              ? "bg-blue-600 text-white"
              : "bg-green-600 text-white"
          }`}
        >
          1
        </div>
        <div className="flex-1">
          <div className={`h-1 rounded ${
            step === "assessment" ? "bg-green-600" : "bg-gray-200"
          }`} />
        </div>
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
            step === "assessment"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          2
        </div>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {step === "location" ? "Select Location" : "Assessment Form"}
        </span>
      </div>

      {/* Step Content */}
      {step === "location" && (
        <LocationSelection onLocationSelected={handleLocationSelected} />
      )}

      {step === "assessment" && (
        <AssessmentForm
          locationData={selectedLocation}
          onBack={handleBackToLocation}
        />
      )}
    </div>
  );
}
"use client";

import React, { useState, useEffect } from "react";
import { LocationData } from "./AssessmentWorkflow";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface LocationSelectionProps {
  onLocationSelected: (locationData: LocationData) => void;
}

// Mock data - in a real app, this would come from the API
const mockDistricts = [
  { id: "1", name: "Ibadan North" },
  { id: "2", name: "Ibadan South" },
  { id: "3", name: "Oyo Central" },
];

const mockLgas = {
  "1": [
    { id: "1", name: "Agodi LGA" },
    { id: "2", name: "Mokola LGA" },
  ],
  "2": [
    { id: "3", name: "Bodija LGA" },
    { id: "4", name: "Ring Road LGA" },
  ],
  "3": [
    { id: "5", name: "Oyo Town LGA" },
    { id: "6", name: "Atiba LGA" },
  ],
};

const mockPhcs = {
  "1": [
    { id: "1", name: "Central PHC Agodi" },
    { id: "2", name: "Community Health Center Agodi" },
  ],
  "2": [
    { id: "3", name: "Mokola Primary Health Center" },
    { id: "4", name: "Mokola Community Clinic" },
  ],
  "3": [
    { id: "5", name: "Bodija Health Center" },
    { id: "6", name: "Bodija Medical Center" },
  ],
  "4": [
    { id: "7", name: "Ring Road PHC" },
    { id: "8", name: "Ring Road Health Post" },
  ],
  "5": [
    { id: "9", name: "Oyo Town Central PHC" },
    { id: "10", name: "Oyo Community Health Center" },
  ],
  "6": [
    { id: "11", name: "Atiba Health Center" },
    { id: "12", name: "Atiba Medical Post" },
  ],
};

export default function LocationSelection({
  onLocationSelected,
}: LocationSelectionProps) {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedLga, setSelectedLga] = useState("");
  const [selectedPhc, setSelectedPhc] = useState("");
  const [selectedQuarter, setSelectedQuarter] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const [availableLgas, setAvailableLgas] = useState<Array<{ id: string; name: string }>>([]);
  const [availablePhcs, setAvailablePhcs] = useState<Array<{ id: string; name: string }>>([]);

  // Generate years (current year and previous 2 years)
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1, currentYear - 2].map(year => year.toString());
  const quarters = ["Q1", "Q2", "Q3", "Q4"];

  useEffect(() => {
    if (selectedDistrict) {
      setAvailableLgas(mockLgas[selectedDistrict as keyof typeof mockLgas] || []);
      setSelectedLga("");
      setSelectedPhc("");
      setAvailablePhcs([]);
    }
  }, [selectedDistrict]);

  useEffect(() => {
    if (selectedLga) {
      setAvailablePhcs(mockPhcs[selectedLga as keyof typeof mockPhcs] || []);
      setSelectedPhc("");
    }
  }, [selectedLga]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDistrict || !selectedLga || !selectedPhc || !selectedQuarter || !selectedYear) {
      alert("Please fill all fields");
      return;
    }

    const district = mockDistricts.find(d => d.id === selectedDistrict);
    const lga = availableLgas.find(l => l.id === selectedLga);
    const phc = availablePhcs.find(p => p.id === selectedPhc);

    onLocationSelected({
      district: district || null,
      lga: lga || null,
      phc: phc || null,
      quarter: selectedQuarter,
      year: selectedYear,
    });
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
      <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
        Select Assessment Location & Period
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* District Selection */}
          <div>
            <label
              htmlFor="district"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              District
            </label>
            <select
              id="district"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              required
            >
              <option value="">Select District</option>
              {mockDistricts.map((district) => (
                <option key={district.id} value={district.id}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>

          {/* LGA Selection */}
          <div>
            <label
              htmlFor="lga"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Local Government Area
            </label>
            <select
              id="lga"
              value={selectedLga}
              onChange={(e) => setSelectedLga(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              disabled={!selectedDistrict}
              required
            >
              <option value="">Select LGA</option>
              {availableLgas.map((lga) => (
                <option key={lga.id} value={lga.id}>
                  {lga.name}
                </option>
              ))}
            </select>
          </div>

          {/* PHC Selection */}
          <div className="md:col-span-2">
            <label
              htmlFor="phc"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Primary Health Care (PHC)
            </label>
            <select
              id="phc"
              value={selectedPhc}
              onChange={(e) => setSelectedPhc(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              disabled={!selectedLga}
              required
            >
              <option value="">Select PHC</option>
              {availablePhcs.map((phc) => (
                <option key={phc.id} value={phc.id}>
                  {phc.name}
                </option>
              ))}
            </select>
          </div>

          {/* Assessment Period */}
          <div>
            <label
              htmlFor="quarter"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Quarter
            </label>
            <select
              id="quarter"
              value={selectedQuarter}
              onChange={(e) => setSelectedQuarter(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              required
            >
              <option value="">Select Quarter</option>
              {quarters.map((quarter) => (
                <option key={quarter} value={quarter}>
                  {quarter}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="year"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Year
            </label>
            <select
              id="year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              required
            >
              <option value="">Select Year</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
            Continue to Assessment
          </button>
        </div>
      </form>
    </div>
  );
}
"use client";

import React, { useState } from "react";
import { locationApi, assessmentApi, authApi } from "@/lib/api";

export default function ApiTestPage() {
  const [testResults, setTestResults] = useState<Record<string, any>>({});
  const [isLoading, setIsLoading] = useState(false);

  const runApiTest = async (testName: string, apiCall: () => Promise<any>) => {
    setIsLoading(true);
    try {
      const result = await apiCall();
      setTestResults(prev => ({
        ...prev,
        [testName]: {
          success: result.success,
          data: result.success ? "✅ Connected" : result.error,
          timestamp: new Date().toLocaleTimeString()
        }
      }));
    } catch (error) {
      setTestResults(prev => ({
        ...prev,
        [testName]: {
          success: false,
          data: error instanceof Error ? error.message : "❌ Connection failed",
          timestamp: new Date().toLocaleTimeString()
        }
      }));
    }
    setIsLoading(false);
  };

  const testEndpoints = [
    {
      name: "Districts API",
      test: () => locationApi.getDistricts(),
      description: "Test fetching districts from the backend"
    },
    {
      name: "Assessments API", 
      test: () => assessmentApi.getAssessments(),
      description: "Test fetching assessment questions"
    },
    {
      name: "Auth API",
      test: () => authApi.getCurrentUser(),
      description: "Test authentication endpoint (may fail without token)"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          API Connection Test
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Test connection to the Nest.js backend API at{" "}
          <code className="rounded bg-gray-100 px-1 text-sm dark:bg-gray-800">
            {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'}
          </code>
        </p>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
        <h2 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">
          API Endpoint Tests
        </h2>
        
        <div className="space-y-4">
          {testEndpoints.map((endpoint) => (
            <div key={endpoint.name} className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {endpoint.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {endpoint.description}
                </p>
                {testResults[endpoint.name] && (
                  <div className="mt-2">
                    <span className={`text-sm ${testResults[endpoint.name].success ? 'text-green-600' : 'text-red-600'}`}>
                      {testResults[endpoint.name].data}
                    </span>
                    <span className="ml-2 text-xs text-gray-500">
                      {testResults[endpoint.name].timestamp}
                    </span>
                  </div>
                )}
              </div>
              <button
                onClick={() => runApiTest(endpoint.name, endpoint.test)}
                disabled={isLoading}
                className="ml-4 inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )}
                Test
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg bg-yellow-50 p-4 dark:bg-yellow-900/20">
          <div className="flex">
            <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Backend Required
              </h3>
              <p className="mt-1 text-sm text-yellow-700 dark:text-yellow-300">
                These tests require the backend to be running at{" "}
                <code>{process.env.NEXT_PUBLIC_API_URL}</code>. If tests fail, ensure the backend is running and endpoints match the expected API structure.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={() => {
              testEndpoints.forEach(endpoint => {
                runApiTest(endpoint.name, endpoint.test);
              });
            }}
            disabled={isLoading}
            className="w-full rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
          >
            Test All Endpoints
          </button>
        </div>
      </div>
    </div>
  );
}
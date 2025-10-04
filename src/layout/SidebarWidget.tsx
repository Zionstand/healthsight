import React from "react";
import Link from "next/link";

export default function SidebarWidget() {
  return (
    <div
      className={`
        mx-auto mb-10 w-full max-w-60 rounded-2xl bg-blue-50 px-4 py-5 text-center dark:bg-blue-900/20`}
    >
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      </div>
      <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
        HealthSight
      </h3>
      <p className="mb-4 text-gray-500 text-theme-sm dark:text-gray-400">
        Primary Health Care Assessment & Quality Improvement Platform
      </p>
      <Link
        href="/assessments"
        className="flex items-center justify-center p-3 font-medium text-white rounded-lg bg-blue-600 text-theme-sm hover:bg-blue-700"
      >
        Start Assessment
      </Link>
    </div>
  );
}

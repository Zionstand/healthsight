"use client";

import { Role } from "@/lib/api";
import React from "react";

interface User {
  full_name?: string;
  fullName?: string;
  role: Role;
}

interface UserWelcomeProps {
  user: User | null;
}

export default function UserWelcome({ user }: UserWelcomeProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const displayName = user?.fullName || "Unknown";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white md:text-3xl capitalize ">
          Welcome, {displayName}
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Here's an overview of your day.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white font-semibold text-lg">
          {getInitials(displayName)}
        </div>
        <div className="hidden sm:block">
          <p className="font-medium text-gray-900 dark:text-white capitalize">
            {displayName}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
            {user?.role?.name || "Unknown"}
          </p>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { Permission, PermissionGroup, permissionApi } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { CheckIcon } from "@/icons/index";

export default function PermissionsListClient() {
  const [permissionGroups, setPermissionGroups] = useState<PermissionGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedResource, setSelectedResource] = useState<string>("all");

  useEffect(() => {
    fetchPermissions();
  }, []);

  const fetchPermissions = async () => {
    setLoading(true);
    const response = await permissionApi.getPermissions(true);
    if (response.success && response.data) {
      setPermissionGroups(response.data as PermissionGroup[]);
    }
    setLoading(false);
  };

  const getActionColor = (action: string) => {
    const colors: Record<string, string> = {
      create: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      read: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      update: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
      delete: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return colors[action] || "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
  };

  const getScopeColor = (scope: string) => {
    const colors: Record<string, string> = {
      any: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      own: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      assigned: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      district: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      lga: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      phc: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
    };
    return colors[scope] || "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
  };

  const filteredGroups = permissionGroups
    .map(group => ({
      ...group,
      permissions: group.permissions.filter(perm =>
        (selectedResource === "all" || group.resource === selectedResource) &&
        (searchQuery === "" ||
          perm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          perm.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          perm.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
          perm.scope.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }))
    .filter(group => group.permissions.length > 0);

  const allResources = ["all", ...permissionGroups.map(g => g.resource)];
  const totalPermissions = permissionGroups.reduce((sum, g) => sum + g.permissions.length, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            System Permissions
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            View all {totalPermissions} system permissions
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="p-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Search Permissions
              </label>
              <input
                type="text"
                placeholder="Search by name, action, scope, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Filter by Resource
              </label>
              <select
                value={selectedResource}
                onChange={(e) => setSelectedResource(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
              >
                {allResources.map(resource => (
                  <option key={resource} value={resource}>
                    {resource === "all" ? "All Resources" : resource.charAt(0).toUpperCase() + resource.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Permission Groups */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : filteredGroups.length === 0 ? (
          <Card>
            <div className="p-12 text-center text-gray-500">
              No permissions found matching your search
            </div>
          </Card>
        ) : (
          filteredGroups.map((group) => (
            <Card key={group.resource}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                    {group.label}
                  </h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-medium rounded-full">
                    {group.permissions.length} permissions
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {group.permissions.map((permission) => (
                    <div
                      key={permission.id}
                      className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                    >
                      <div className="flex items-start gap-2 mb-2">
                        <CheckIcon className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white break-words">
                            {permission.name}
                          </p>
                        </div>
                      </div>

                      {permission.description && (
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                          {permission.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded ${getActionColor(
                            permission.action
                          )}`}
                        >
                          {permission.action}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor(
                            permission.scope
                          )}`}
                        >
                          {permission.scope}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Legend */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
            Legend
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                Actions
              </p>
              <div className="flex flex-wrap gap-2">
                <span className={`px-2 py-1 text-xs font-medium rounded ${getActionColor("create")}`}>
                  Create
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getActionColor("read")}`}>
                  Read
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getActionColor("update")}`}>
                  Update
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getActionColor("delete")}`}>
                  Delete
                </span>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                Scopes
              </p>
              <div className="flex flex-wrap gap-2">
                <span className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor("any")}`}>
                  Any (All records)
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor("own")}`}>
                  Own (User's records)
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor("assigned")}`}>
                  Assigned (User's assignments)
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor("district")}`}>
                  District (District scope)
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor("lga")}`}>
                  LGA (LGA scope)
                </span>
                <span className={`px-2 py-1 text-xs font-medium rounded ${getScopeColor("phc")}`}>
                  PHC (PHC scope)
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

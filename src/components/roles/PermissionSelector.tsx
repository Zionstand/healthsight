"use client";

import { useState, useEffect } from "react";
import { Permission, PermissionGroup, permissionApi } from "@/lib/api";
import { CheckIcon } from "@/icons/index";

interface PermissionSelectorProps {
  selectedPermissions: number[];
  onChange: (permissionIds: number[]) => void;
}

export default function PermissionSelector({
  selectedPermissions,
  onChange,
}: PermissionSelectorProps) {
  const [permissionGroups, setPermissionGroups] = useState<PermissionGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadPermissions();
  }, []);

  const loadPermissions = async () => {
    setLoading(true);
    const response = await permissionApi.getPermissions(true);
    if (response.success && response.data) {
      setPermissionGroups(response.data as PermissionGroup[]);
      // Expand all groups by default
      const allResources = (response.data as PermissionGroup[]).map(g => g.resource);
      setExpandedGroups(new Set(allResources));
    }
    setLoading(false);
  };

  const togglePermission = (permissionId: number) => {
    if (selectedPermissions.includes(permissionId)) {
      onChange(selectedPermissions.filter((id) => id !== permissionId));
    } else {
      onChange([...selectedPermissions, permissionId]);
    }
  };

  const toggleGroup = (resource: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(resource)) {
      newExpanded.delete(resource);
    } else {
      newExpanded.add(resource);
    }
    setExpandedGroups(newExpanded);
  };

  const selectAllInGroup = (permissions: Permission[]) => {
    const permissionIds = permissions.map((p) => p.id);
    const allSelected = permissionIds.every((id) =>
      selectedPermissions.includes(id)
    );

    if (allSelected) {
      // Deselect all in group
      onChange(selectedPermissions.filter((id) => !permissionIds.includes(id)));
    } else {
      // Select all in group
      const newSelection = [...selectedPermissions];
      permissionIds.forEach((id) => {
        if (!newSelection.includes(id)) {
          newSelection.push(id);
        }
      });
      onChange(newSelection);
    }
  };

  const filteredGroups = permissionGroups
    .map((group) => ({
      ...group,
      permissions: group.permissions.filter(
        (perm) =>
          perm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          perm.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          perm.resource.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((group) => group.permissions.length > 0);

  const getScopeColor = (scope: string) => {
    const colors: Record<string, string> = {
      any: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
      own: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
      assigned: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
      district: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
      lga: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
      phc: "bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300",
    };
    return colors[scope] || "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
  };

  const getActionColor = (action: string) => {
    const colors: Record<string, string> = {
      create: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
      read: "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300",
      update: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
      delete: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
      manage: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",
      approve: "bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300",
      submit: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300",
    };
    return colors[action] || "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500 dark:text-gray-400">Loading permissions...</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div>
        <input
          type="text"
          placeholder="Search permissions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Stats */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        {selectedPermissions.length} permission(s) selected
      </div>

      {/* Permission Groups */}
      <div className="space-y-3">
        {filteredGroups.map((group) => {
          const isExpanded = expandedGroups.has(group.resource);
          const groupPermissionIds = group.permissions.map((p) => p.id);
          const allSelected = groupPermissionIds.every((id) =>
            selectedPermissions.includes(id)
          );
          const someSelected = groupPermissionIds.some((id) =>
            selectedPermissions.includes(id)
          );

          return (
            <div
              key={group.resource}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
            >
              {/* Group Header */}
              <div className="bg-gray-50 dark:bg-gray-800 p-4">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleGroup(group.resource)}
                    className="flex items-center gap-2 flex-1 text-left"
                  >
                    <span className="text-gray-400 dark:text-gray-500 transition-transform">
                      {isExpanded ? "▼" : "▶"}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {group.label}
                    </h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      ({group.permissions.length})
                    </span>
                  </button>
                  <button
                    onClick={() => selectAllInGroup(group.permissions)}
                    className="px-3 py-1 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    {allSelected ? "Deselect All" : "Select All"}
                  </button>
                </div>
              </div>

              {/* Group Permissions */}
              {isExpanded && (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {group.permissions.map((permission) => (
                    <label
                      key={permission.id}
                      className="flex items-start gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center h-5 mt-0.5">
                        <input
                          type="checkbox"
                          checked={selectedPermissions.includes(permission.id)}
                          onChange={() => togglePermission(permission.id)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getActionColor(permission.action)}`}>
                            {permission.action}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getScopeColor(permission.scope)}`}>
                            {permission.scope}
                          </span>
                          <code className="text-xs text-gray-600 dark:text-gray-400 font-mono">
                            {permission.name}
                          </code>
                        </div>
                        {permission.description && (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {permission.description}
                          </p>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredGroups.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No permissions found matching "{searchQuery}"
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Role, roleApi } from "@/lib/api";
import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button/Button";
import {
  PlusIcon,
  PencilIcon,
  TrashBinIcon,
  CheckIcon,
} from "@/icons/index";

export default function RolesListClient() {
  const router = useRouter();
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoading(true);
    const response = await roleApi.getRoles();
    if (response.success && response.data) {
      setRoles(response.data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string, role: Role) => {
    if (role.isSystem) {
      alert("System roles cannot be deleted");
      return;
    }

    if (role.userCount && role.userCount > 0) {
      alert(`Cannot delete role "${role.name}" because it has ${role.userCount} user(s) assigned`);
      return;
    }

    if (!confirm(`Are you sure you want to delete the role "${role.name}"?`)) return;

    const response = await roleApi.deleteRole(id);
    if (response.success) {
      fetchRoles();
    } else {
      alert(response.error || "Failed to delete role");
    }
  };

  const handleEdit = (role: Role) => {
    router.push(`/roles/${role.id}/edit`);
  };

  const handleCreate = () => {
    router.push("/roles/new");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Roles Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage user roles and permissions
          </p>
        </div>
        <Button onClick={handleCreate}>
          <PlusIcon className="h-5 w-5 mr-2" />
          Add Role
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            Loading...
          </div>
        ) : roles.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No roles found
          </div>
        ) : (
          roles.map((role) => (
            <Card key={role.id}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                        {role.name}
                      </h3>
                      {role.isSystem && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-medium rounded">
                          System
                        </span>
                      )}
                    </div>
                    {role.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {role.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <CheckIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">
                        {role.permissions?.length || 0} permissions
                      </span>
                    </div>
                    {role.userCount !== undefined && (
                      <div className="flex items-center gap-1">
                        <span className="text-gray-600 dark:text-gray-400">
                          {role.userCount} user{role.userCount !== 1 ? 's' : ''}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Permission Preview */}
                  {role.permissions && role.permissions.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">
                        Permissions
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {role.permissions.slice(0, 4).map((permission, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded text-gray-700 dark:text-gray-300 font-mono"
                          >
                            {permission.split(':')[0]}:{permission.split(':')[1]}
                          </span>
                        ))}
                        {role.permissions.length > 4 && (
                          <span className="px-2 py-1 text-xs text-gray-500 font-medium">
                            +{role.permissions.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => handleEdit(role)}
                    className="flex-1 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors text-sm font-medium"
                  >
                    <PencilIcon className="h-4 w-4 inline mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(role.id, role)}
                    disabled={role.isSystem}
                    className={`flex-1 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                      role.isSystem
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                        : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40'
                    }`}
                  >
                    <TrashBinIcon className="h-4 w-4 inline mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

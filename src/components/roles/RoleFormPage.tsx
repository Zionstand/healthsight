"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { roleApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import { Card } from "@/components/ui/card";
import { ArrowLeftIcon } from "@/icons/index";
import PermissionSelector from "./PermissionSelector";

export default function RoleFormPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    permissionIds: [] as number[],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await roleApi.createRole(formData);

      if (response.success) {
        router.push("/roles");
      } else {
        setError(response.error || "Failed to create role");
      }
    } catch (error) {
      console.error("Error creating role:", error);
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePermissionsChange = (permissionIds: number[]) => {
    setFormData({
      ...formData,
      permissionIds,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Role</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Define a new role with specific permissions
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <div className="p-6 space-y-4">
            <div>
              <Label htmlFor="name">Role Name</Label>
              <InputField
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g., PHC Officer, LGA Coordinator"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <TextArea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe this role and its responsibilities"
              />
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="mb-4">
              <Label>Assign Permissions</Label>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Select the permissions this role should have. You can search and filter by resource type.
              </p>
            </div>
            <PermissionSelector
              selectedPermissions={formData.permissionIds}
              onChange={handlePermissionsChange}
            />
          </div>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={loading || !formData.name}>
            {loading ? "Creating..." : "Create Role"}
          </Button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { roleApi, Role } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import { Card } from "@/components/ui/card";
import { ArrowLeftIcon, PlusIcon, TrashBinIcon } from "@/icons/index";

interface RoleEditFormPageProps {
  roleId: string;
}

export default function RoleEditFormPage({ roleId }: RoleEditFormPageProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    permissions: [] as string[],
  });
  const [newPermission, setNewPermission] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    fetchRole();
  }, [roleId]);

  const fetchRole = async () => {
    const response = await roleApi.getRole(roleId);
    if (response.success && response.data) {
      const role = response.data;
      setFormData({
        name: role.name || "",
        description: role.description || "",
        permissions: role.permissions || [],
      });
    }
    setInitialLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await roleApi.updateRole(roleId, formData);

      if (response.success) {
        router.push("/roles");
      }
    } catch (error) {
      console.error("Error updating role:", error);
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

  const addPermission = () => {
    if (newPermission.trim()) {
      setFormData({
        ...formData,
        permissions: [...formData.permissions, newPermission.trim()],
      });
      setNewPermission("");
    }
  };

  const removePermission = (index: number) => {
    setFormData({
      ...formData,
      permissions: formData.permissions.filter((_, i) => i !== index),
    });
  };

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Role</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Update role information and permissions
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="name">Role Name</Label>
            <InputField
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., PHC Officer, District Director"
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

          <div>
            <Label>Permissions</Label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <InputField
                  type="text"
                  value={newPermission}
                  onChange={(e) => setNewPermission(e.target.value)}
                  placeholder="Add permission (e.g., manage_users)"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addPermission();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={addPermission}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <PlusIcon className="h-5 w-5" />
                </button>
              </div>

              {formData.permissions.length > 0 && (
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 space-y-2">
                  {formData.permissions.map((permission, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 px-3 py-2 rounded"
                    >
                      <span className="text-sm text-gray-900 dark:text-white">
                        {permission}
                      </span>
                      <button
                        type="button"
                        onClick={() => removePermission(index)}
                        className="text-red-600 hover:text-red-800 dark:text-red-400"
                      >
                        <TrashBinIcon className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Role"}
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
      </Card>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Role, roleApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import { CloseLineIcon, PlusIcon, TrashBinIcon } from "@/icons/index";

interface RoleFormModalProps {
  role: Role | null;
  onClose: () => void;
  onSave: () => void;
}

export default function RoleFormModal({ role, onClose, onSave }: RoleFormModalProps) {
  const [formData, setFormData] = useState({
    name: role?.name || "",
    description: role?.description || "",
    permissions: role?.permissions || [],
  });
  const [newPermission, setNewPermission] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = role
        ? await roleApi.updateRole(role.id, formData)
        : await roleApi.createRole(formData);

      if (response.success) {
        onSave();
      }
    } catch (error) {
      console.error("Error saving role:", error);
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
        permissions: [...(formData.permissions || []), newPermission.trim()],
      });
      setNewPermission("");
    }
  };

  const removePermission = (index: number) => {
    setFormData({
      ...formData,
      permissions: formData.permissions?.filter((_, i) => i !== index) || [],
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {role ? "Edit Role" : "Create Role"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <CloseLineIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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

              {formData.permissions && formData.permissions.length > 0 && (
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
              {loading ? "Saving..." : role ? "Update Role" : "Create Role"}
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

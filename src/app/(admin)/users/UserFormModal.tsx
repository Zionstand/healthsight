"use client";

import { useState, useEffect } from "react";
import { User, userApi, Role, District, LGA, PHC, locationApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { CloseLineIcon } from "@/icons/index";

interface UserFormModalProps {
  user: User | null;
  roles: Role[];
  onClose: () => void;
  onSave: () => void;
}

export default function UserFormModal({ user, roles, onClose, onSave }: UserFormModalProps) {
  const [formData, setFormData] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    role: user?.role || "",
    password: "",
    district_id: user?.district_id || "",
    lga_id: user?.lga_id || "",
    phc_id: user?.phc_id || "",
  });
  const [loading, setLoading] = useState(false);
  const [districts, setDistricts] = useState<District[]>([]);
  const [lgas, setLGAs] = useState<LGA[]>([]);
  const [phcs, setPHCs] = useState<PHC[]>([]);

  useEffect(() => {
    fetchDistricts();
  }, []);

  useEffect(() => {
    if (formData.district_id) {
      fetchLGAs(formData.district_id);
    }
  }, [formData.district_id]);

  useEffect(() => {
    if (formData.lga_id) {
      fetchPHCs(formData.lga_id);
    }
  }, [formData.lga_id]);

  const fetchDistricts = async () => {
    const response = await locationApi.getDistricts();
    if (response.success && response.data) {
      setDistricts(response.data);
    }
  };

  const fetchLGAs = async (districtId: string) => {
    const response = await locationApi.getLGAs(districtId);
    if (response.success && response.data) {
      setLGAs(response.data);
    }
  };

  const fetchPHCs = async (lgaId: string) => {
    const response = await locationApi.getPHCs(lgaId);
    if (response.success && response.data) {
      setPHCs(response.data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = user
        ? await userApi.updateUser(user.id, formData)
        : await userApi.createUser(formData);

      if (response.success) {
        onSave();
      }
    } catch (error) {
      console.error("Error saving user:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {user ? "Edit User" : "Create User"}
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
            <Label htmlFor="full_name">Full Name</Label>
            <InputField
              id="full_name"
              name="full_name"
              type="text"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <InputField
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {!user && (
            <div>
              <Label htmlFor="password">Password</Label>
              <InputField
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div>
            <Label htmlFor="role">Role</Label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Role</option>
              {roles.map((role) => (
                <option key={role.id} value={role.name}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="district_id">District</Label>
            <select
              id="district_id"
              name="district_id"
              value={formData.district_id}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select District</option>
              {districts.map((district) => (
                <option key={district.id} value={district.id}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>

          {formData.district_id && (
            <div>
              <Label htmlFor="lga_id">LGA</Label>
              <select
                id="lga_id"
                name="lga_id"
                value={formData.lga_id}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select LGA</option>
                {lgas.map((lga) => (
                  <option key={lga.id} value={lga.id}>
                    {lga.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {formData.lga_id && (
            <div>
              <Label htmlFor="phc_id">PHC</Label>
              <select
                id="phc_id"
                name="phc_id"
                value={formData.phc_id}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select PHC</option>
                {phcs.map((phc) => (
                  <option key={phc.id} value={phc.id}>
                    {phc.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : user ? "Update User" : "Create User"}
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

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { userApi, roleApi, Role, District, LGA, PHC, locationApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { Card } from "@/components/ui/card";
import { ArrowLeftIcon } from "@/icons/index";

interface UserEditFormPageProps {
  userId: string;
}

export default function UserEditFormPage({ userId }: UserEditFormPageProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    role_id: 0,
    password: "",
    district_id: "",
    lga_id: "",
    phc_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [roles, setRoles] = useState<Role[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [lgas, setLGAs] = useState<LGA[]>([]);
  const [phcs, setPHCs] = useState<PHC[]>([]);

  useEffect(() => {
    fetchUser();
    fetchRoles();
    fetchDistricts();
  }, [userId]);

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

  const fetchUser = async () => {
    const response = await userApi.getUser(userId);
    if (response.success && response.data) {
      const user = response.data;
      setFormData({
        full_name: user.fullName || "",
        email: user.email || "",
        role_id: user.roleId || 0,
        password: "",
        district_id: user.district_id || "",
        lga_id: user.lga_id || "",
        phc_id: user.phc_id || "",
      });
    }
    setInitialLoading(false);
  };

  const fetchRoles = async () => {
    const response = await roleApi.getRoles();
    if (response.success && response.data) {
      setRoles(response.data);
    }
  };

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
      const response = await userApi.updateUser(userId, formData);

      if (response.success) {
        router.push("/users");
      }
    } catch (error) {
      console.error("Error updating user:", error);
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit User</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Update user information
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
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

          <div>
            <Label htmlFor="password">Password (leave blank to keep current)</Label>
            <InputField
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current password"
            />
          </div>

          <div>
            <Label htmlFor="role">Role</Label>
            <select
              id="role"
              name="role"
              value={formData.role_id}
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
              {loading ? "Updating..." : "Update User"}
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

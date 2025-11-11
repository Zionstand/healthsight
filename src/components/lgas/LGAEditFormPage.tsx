"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { locationApi, District } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { Card } from "@/components/ui/card";
import { ArrowLeftIcon } from "@/icons/index";

interface LGAEditFormPageProps {
  lgaId: string;
}

export default function LGAEditFormPage({ lgaId }: LGAEditFormPageProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    districtId: 0,
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [districts, setDistricts] = useState<District[]>([]);

  useEffect(() => {
    fetchLGA();
    fetchDistricts();
  }, [lgaId]);

  const fetchLGA = async () => {
    const response = await locationApi.getLGA(lgaId);
    if (response.success && response.data) {
      setFormData({
        name: response.data.name || "",
        districtId: response.data.districtId || 0,
      });
    }
    setInitialLoading(false);
  };

  const fetchDistricts = async () => {
    const response = await locationApi.getDistricts();
    if (response.success && response.data) {
      setDistricts(response.data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const lgaData = {
        name: formData.name,
        districtId: formData.districtId,
      };

      const response = await locationApi.updateLGA(lgaId, lgaData);

      if (response.success) {
        router.push("/lgas");
      }
    } catch (error) {
      console.error("Error updating LGA:", error);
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit LGA</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Update LGA information
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="name">LGA Name</Label>
            <InputField
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter LGA name"
            />
          </div>

          <div>
            <Label htmlFor="districtId">District</Label>
            <select
              id="districtId"
              name="districtId"
              value={formData.districtId}
              onChange={handleChange}
              required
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

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update LGA"}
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

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { phcApi, District, LGA, locationApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { Card } from "@/components/ui/card";
import { ArrowLeftIcon } from "@/icons/index";

interface PHCEditFormPageProps {
  phcId: string;
}

export default function PHCEditFormPage({ phcId }: PHCEditFormPageProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    lga_id: "",
    district_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [districts, setDistricts] = useState<District[]>([]);
  const [lgas, setLGAs] = useState<LGA[]>([]);

  useEffect(() => {
    fetchPHC();
    fetchDistricts();
  }, [phcId]);

  useEffect(() => {
    if (formData.district_id) {
      fetchLGAs(formData.district_id);
    }
  }, [formData.district_id]);

  const fetchPHC = async () => {
    const response = await phcApi.getPHC(phcId);
    if (response.success && response.data) {
      const phc = response.data;
      setFormData({
        name: phc.name || "",
        lga_id: phc.lga_id || "",
        district_id: phc.district_id || "",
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

  const fetchLGAs = async (districtId: string) => {
    const response = await locationApi.getLGAs(districtId);
    if (response.success && response.data) {
      setLGAs(response.data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const phcData = {
        name: formData.name,
        lgaId: parseInt(formData.lga_id),
        districtId: parseInt(formData.district_id),
      };

      const response = await phcApi.updatePHC(phcId, phcData);

      if (response.success) {
        router.push("/phcs");
      }
    } catch (error) {
      console.error("Error updating PHC:", error);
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit PHC</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Update PHC information
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="name">PHC Name</Label>
            <InputField
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter PHC name"
            />
          </div>

          <div>
            <Label htmlFor="district_id">District</Label>
            <select
              id="district_id"
              name="district_id"
              value={formData.district_id}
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

          {formData.district_id && (
            <div>
              <Label htmlFor="lga_id">LGA</Label>
              <select
                id="lga_id"
                name="lga_id"
                value={formData.lga_id}
                onChange={handleChange}
                required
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

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update PHC"}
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

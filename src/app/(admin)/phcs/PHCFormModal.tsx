"use client";

import { useState, useEffect } from "react";
import { PHC, phcApi, District, LGA, locationApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { CloseLineIcon } from "@/icons/index";

interface PHCFormModalProps {
  phc: PHC | null;
  onClose: () => void;
  onSave: () => void;
}

export default function PHCFormModal({ phc, onClose, onSave }: PHCFormModalProps) {
  const [formData, setFormData] = useState({
    name: phc?.name || "",
    lga_id: phc?.lga_id || "",
    district_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [districts, setDistricts] = useState<District[]>([]);
  const [lgas, setLGAs] = useState<LGA[]>([]);

  useEffect(() => {
    fetchDistricts();
  }, []);

  useEffect(() => {
    if (formData.district_id) {
      fetchLGAs(formData.district_id);
    }
  }, [formData.district_id]);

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
        lga_id: formData.lga_id,
      };

      const response = phc
        ? await phcApi.updatePHC(phc.id, phcData)
        : await phcApi.createPHC(phcData);

      if (response.success) {
        onSave();
      }
    } catch (error) {
      console.error("Error saving PHC:", error);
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
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 max-w-2xl w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {phc ? "Edit PHC" : "Create PHC"}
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
              {loading ? "Saving..." : phc ? "Update PHC" : "Create PHC"}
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

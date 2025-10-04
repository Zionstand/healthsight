"use client";

import { useState, useEffect } from "react";
import { PHC, phcApi, District, LGA, locationApi } from "@/lib/api";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import {
  PlusIcon,
  PencilIcon,
  TrashBinIcon,
  MapPinIcon,
} from "@/icons/index";
import {
  HealthDashboardIcon,
} from "@/icons/health";
import PHCFormModal from "./PHCFormModal";

export default function PHCsListClient() {
  const [phcs, setPHCs] = useState<PHC[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [lgas, setLGAs] = useState<LGA[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPHC, setEditingPHC] = useState<PHC | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedLGA, setSelectedLGA] = useState("");

  useEffect(() => {
    fetchDistricts();
    fetchPHCs();
  }, []);

  useEffect(() => {
    if (selectedDistrict) {
      fetchLGAs(selectedDistrict);
    } else {
      setLGAs([]);
      setSelectedLGA("");
    }
  }, [selectedDistrict]);

  useEffect(() => {
    if (selectedLGA) {
      fetchPHCs(selectedLGA);
    } else if (!selectedDistrict) {
      fetchPHCs();
    }
  }, [selectedLGA]);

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

  const fetchPHCs = async (lgaId?: string) => {
    setLoading(true);
    const response = await phcApi.getPHCs(lgaId);
    if (response.success && response.data) {
      setPHCs(response.data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this PHC?")) return;
    const response = await phcApi.deletePHC(id);
    if (response.success) {
      fetchPHCs(selectedLGA || undefined);
    }
  };

  const handleEdit = (phc: PHC) => {
    setEditingPHC(phc);
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingPHC(null);
    setShowModal(true);
  };

  const handleSave = () => {
    setShowModal(false);
    fetchPHCs(selectedLGA || undefined);
  };

  const getLGAName = (lgaId: string) => {
    const lga = lgas.find((l) => l.id === lgaId);
    return lga?.name || lgaId;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            PHCs Management
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage Primary Health Centers across districts and LGAs
          </p>
        </div>
        <Button onClick={handleCreate}>
          <PlusIcon className="h-5 w-5 mr-2" />
          Add PHC
        </Button>
      </div>

      <div className="flex gap-4 items-center">
        <div className="flex-1">
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Districts</option>
            {districts.map((district) => (
              <option key={district.id} value={district.id}>
                {district.name}
              </option>
            ))}
          </select>
        </div>

        {selectedDistrict && (
          <div className="flex-1">
            <select
              value={selectedLGA}
              onChange={(e) => setSelectedLGA(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All LGAs</option>
              {lgas.map((lga) => (
                <option key={lga.id} value={lga.id}>
                  {lga.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <ComponentCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  PHC Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  LGA
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : phcs.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                    No PHCs found
                  </td>
                </tr>
              ) : (
                phcs.map((phc) => (
                  <tr
                    key={phc.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                          <HealthDashboardIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {phc.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        {getLGAName(phc.lga_id)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(phc)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                          title="Edit"
                        >
                          <PencilIcon className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(phc.id)}
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                          title="Delete"
                        >
                          <TrashBinIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </ComponentCard>

      {showModal && (
        <PHCFormModal
          phc={editingPHC}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

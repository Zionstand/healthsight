"use client";

import { useState } from "react";
import { Assessment, assessmentApi } from "@/lib/api";
import Button from "@/components/ui/button/Button";
import InputField from "@/components/form/input/InputField";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import { CloseLineIcon } from "@/icons/index";

interface QuestionFormModalProps {
  question: Assessment | null;
  questions: Assessment[];
  onClose: () => void;
  onSave: () => void;
}

export default function QuestionFormModal({
  question,
  questions,
  onClose,
  onSave,
}: QuestionFormModalProps) {
  const [formData, setFormData] = useState({
    question: question?.question || "",
    type: question?.type || "yes_no",
    section: question?.section || "",
    order: question?.order || 1,
    parent_id: question?.parent_id || "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = question
        ? await assessmentApi.updateQuestion(question.id, formData)
        : await assessmentApi.createQuestion(formData);

      if (response.success) {
        onSave();
      }
    } catch (error) {
      console.error("Error saving question:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const value = e.target.name === "order" ? parseInt(e.target.value) : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const parentQuestions = questions.filter(
    (q) => !q.parent_id && q.id !== question?.id
  );
  const sections = Array.from(new Set(questions.map((q) => q.section))).sort();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {question ? "Edit Question" : "Create Question"}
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
            <Label htmlFor="question">Question</Label>
            <TextArea
              id="question"
              name="question"
              value={formData.question}
              onChange={handleChange}
              required
              rows={3}
              placeholder="Enter the assessment question"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="type">Question Type</Label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="yes_no">Yes/No</option>
                <option value="text">Text</option>
                <option value="multiple_choice">Multiple Choice</option>
              </select>
            </div>

            <div>
              <Label htmlFor="order">Order</Label>
              <InputField
                id="order"
                name="order"
                type="number"
                value={formData.order}
                onChange={handleChange}
                required
                min="1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="section">Section</Label>
            <div className="flex gap-2">
              <select
                id="section"
                name="section"
                value={formData.section}
                onChange={handleChange}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select or type new section</option>
                {sections.map((section) => (
                  <option key={section} value={section}>
                    {section}
                  </option>
                ))}
              </select>
            </div>
            <InputField
              type="text"
              name="section"
              value={formData.section}
              onChange={handleChange}
              placeholder="Or type a new section name"
              className="mt-2"
              required
            />
          </div>

          <div>
            <Label htmlFor="parent_id">Parent Question (Optional)</Label>
            <select
              id="parent_id"
              name="parent_id"
              value={formData.parent_id}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">None (Top-level question)</option>
              {parentQuestions.map((q) => (
                <option key={q.id} value={q.id}>
                  {q.order}. {q.question.substring(0, 60)}
                  {q.question.length > 60 ? "..." : ""}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Set a parent to create a conditional sub-question
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : question
                ? "Update Question"
                : "Create Question"}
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

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Assessment, assessmentApi } from "@/lib/api";
import TextArea from "@/components/form/input/TextArea";
import Label from "@/components/form/Label";
import { Card } from "@/components/ui/card";
import { ArrowLeftIcon } from "@/icons/index";

interface QuestionEditFormPageProps {
  questionId: string;
}

export default function QuestionEditFormPage({ questionId }: QuestionEditFormPageProps) {
  const router = useRouter();
  const [questions, setQuestions] = useState<Assessment[]>([]);
  const [formData, setFormData] = useState<{
    question: string;
    type: 'yes_no' | 'text' | 'multiple_choice';
    section: string;
    order: number;
    parent_id: string;
  }>({
    question: "",
    type: "yes_no",
    section: "",
    order: 1,
    parent_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
    fetchQuestion();
  }, [questionId]);

  const fetchQuestions = async () => {
    const response = await assessmentApi.getAssessments();
    if (response.success && response.data) {
      setQuestions(response.data);
    }
  };

  const fetchQuestion = async () => {
    const response = await assessmentApi.getQuestion(questionId);
    if (response.success && response.data) {
      const q = response.data;
      setFormData({
        question: q.question || "",
        type: q.type || "yes_no",
        section: q.section || "",
        order: q.order || 1,
        parent_id: q.parent_id || "",
      });
    }
    setInitialLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await assessmentApi.updateQuestion(questionId, formData);

      if (response.success) {
        router.push("/questions/assessment");
      }
    } catch (error) {
      console.error("Error updating question:", error);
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

  const parentQuestions = questions.filter((q) => !q.parent_id && q.id !== questionId);
  const sections = Array.from(new Set(questions.map((q) => q.section))).sort();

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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Question</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Update assessment question
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <Label htmlFor="question">Question</Label>
            <TextArea
              placeholder="Enter the assessment question"
              rows={3}
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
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
              <input
                type="number"
                id="order"
                name="order"
                value={formData.order}
                onChange={handleChange}
                required
                min="1"
                className="h-11 w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm shadow-theme-xs text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="section">Section</Label>
            <input
              type="text"
              id="section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              placeholder="Enter section name"
              required
              list="sections-list"
              className="h-11 w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm shadow-theme-xs text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
            />
            <datalist id="sections-list">
              {sections.map((section) => (
                <option key={section} value={section} />
              ))}
            </datalist>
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
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center font-medium gap-2 rounded-lg transition px-5 py-3.5 text-sm bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Question"}
            </button>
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

import QuestionEditFormPage from "@/components/assessment/QuestionEditFormPage";

export default function EditQuestionPage({ params }: { params: { id: string } }) {
  return <QuestionEditFormPage questionId={params.id} />;
}

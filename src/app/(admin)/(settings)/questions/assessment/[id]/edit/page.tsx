import QuestionEditFormPage from "@/components/assessment/QuestionEditFormPage";

export default async function EditQuestionPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <QuestionEditFormPage questionId={id} />;
}

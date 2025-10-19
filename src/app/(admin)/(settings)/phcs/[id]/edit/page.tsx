import PHCEditFormPage from "@/components/phcs/PHCEditFormPage";

export default async function EditPHCPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <PHCEditFormPage phcId={id} />;
}

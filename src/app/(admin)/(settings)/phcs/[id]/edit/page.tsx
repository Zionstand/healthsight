import PHCEditFormPage from "@/components/phcs/PHCEditFormPage";

export default function EditPHCPage({ params }: { params: { id: string } }) {
  return <PHCEditFormPage phcId={params.id} />;
}

import RoleEditFormPage from "@/components/roles/RoleEditFormPage";

export default function EditRolePage({ params }: { params: { id: string } }) {
  return <RoleEditFormPage roleId={params.id} />;
}

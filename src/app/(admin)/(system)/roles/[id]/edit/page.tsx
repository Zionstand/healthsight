import RoleEditFormPage from "@/components/roles/RoleEditFormPage";

export default async function EditRolePage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <RoleEditFormPage roleId={id} />;
}

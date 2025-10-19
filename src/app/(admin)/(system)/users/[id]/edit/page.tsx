import UserEditFormPage from "@/components/users/UserEditFormPage";

export default async function EditUserPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <UserEditFormPage userId={id} />;
}

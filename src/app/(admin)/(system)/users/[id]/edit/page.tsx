import UserEditFormPage from "@/components/users/UserEditFormPage";

export default function EditUserPage({ params }: { params: { id: string } }) {
  return <UserEditFormPage userId={params.id} />;
}

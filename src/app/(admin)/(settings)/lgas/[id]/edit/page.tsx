import LGAEditFormPage from "@/components/lgas/LGAEditFormPage";

export default async function EditLGAPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <LGAEditFormPage lgaId={id} />;
}

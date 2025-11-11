import DistrictEditFormPage from "@/components/districts/DistrictEditFormPage";

export default async function EditDistrictPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <DistrictEditFormPage districtId={id} />;
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionCards } from "../../_components/sidebar/section-cards";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "../../_components/sidebar/site-header";
import { AppointmentTable } from "./_components/AppointmentsTable";

export default function Page() {
	return (
		<div>
			<SiteHeader title="Welcome, The Tom Media" />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<SectionCards />
				<div className="mt-8">
					<h3 className="font-semibold text-lg">
						Upcoming Appointments
					</h3>
					<Card className="gap-0 p-0 mt-2 overflow-hidden">
						<CardContent className="p-0">
							<AppointmentTable />
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}

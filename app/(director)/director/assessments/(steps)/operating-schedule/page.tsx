import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OperatingScheduleForm } from "./_components/OperatingScheduleForm";

const page = () => {
	return (
		<div>
			<Card className="gap-0">
				<CardHeader className="pb-4">
					<CardTitle>Operating schedule</CardTitle>
				</CardHeader>
				<CardContent className="border-t pt-6">
					<OperatingScheduleForm />
				</CardContent>
			</Card>
		</div>
	);
};

export default page;

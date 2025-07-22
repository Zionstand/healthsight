import { IconUsersGroup } from "@tabler/icons-react";
import React from "react";
import { AssessmentCard } from "./AssessmentCard";
import {
	CalendarDays,
	ChartNoAxesCombined,
	CircleCheck,
	SquareActivity,
} from "lucide-react";

export const AssessmentCards = () => {
	return (
		<div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
			<AssessmentCard
				title={"Total users"}
				number={"4"}
				icon={CalendarDays}
				bgColor="bg-primary border-primary"
			/>
			<AssessmentCard
				title={"Total PHCs"}
				number={"67"}
				icon={CircleCheck}
				bgColor="bg-[#198754] border-[#198754]"
			/>
			<AssessmentCard
				title={"Pending applications"}
				number={"3"}
				icon={SquareActivity}
				bgColor="bg-[#0DCAF0] border-[#0DCAF0]"
			/>
			<AssessmentCard
				title={"Rejected applications"}
				number={"0"}
				icon={ChartNoAxesCombined}
				bgColor="bg-[#FFC107] border-[#FFC107]"
			/>
		</div>
	);
};

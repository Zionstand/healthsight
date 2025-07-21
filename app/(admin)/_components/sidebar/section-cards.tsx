import {
	IconTrendingDown,
	IconTrendingUp,
	IconUsersGroup,
} from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import { SectionCard } from "./section-card";
import { Clock, Hospital, X } from "lucide-react";

export function SectionCards() {
	return (
		<div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
			<SectionCard
				title={"Total users"}
				number={"4"}
				icon={IconUsersGroup}
				bgColor="bg-primary border-primary"
			/>
			<SectionCard
				title={"Total PHCs"}
				number={"67"}
				icon={Hospital}
				bgColor="bg-[#198754] border-[#198754]"
			/>
			<SectionCard
				title={"Pending applications"}
				number={"3"}
				icon={Clock}
				bgColor="bg-[#FFC107] border-[#FFC107]"
			/>
			<SectionCard
				title={"Rejected applications"}
				number={"0"}
				icon={X}
				bgColor="bg-[#DC3545] border-[#DC3545]"
			/>
		</div>
	);
}

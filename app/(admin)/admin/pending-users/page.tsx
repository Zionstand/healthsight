import { Card } from "@/components/ui/card";
import { PendingUsersTable } from "./_components/PendingUsersTable";
import { SiteHeader } from "../../_components/sidebar/site-header";
import { IconUser } from "@tabler/icons-react";

const page = () => {
	return (
		<div>
			<SiteHeader title={"Pending users approval"} icon={IconUser} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<h1 className="font-semibold mb-2 text-3xl md:text-4xl"></h1>
				<Card className="gap-0 py-0 mt-4">
					<PendingUsersTable />
				</Card>
			</div>
		</div>
	);
};

export default page;

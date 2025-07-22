import { Separator } from "@/components/ui/separator";
import React from "react";
import { UsersTable } from "./_components/UsersTable";
import { Card } from "@/components/ui/card";
import { SiteHeader } from "../../_components/sidebar/site-header";
import { IconUsersGroup } from "@tabler/icons-react";

const page = () => {
	return (
		<div>
			<SiteHeader title={"User management"} icon={IconUsersGroup} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<Card className="gap-0 py-0 mt-4">
					<UsersTable />
				</Card>
			</div>
		</div>
	);
};

export default page;

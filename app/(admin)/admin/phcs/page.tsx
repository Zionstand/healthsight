import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { PHCsTable } from "./_components/PHCsTable";
import { IconHomePlus } from "@tabler/icons-react";
import { SiteHeader } from "../../_components/sidebar/site-header";

const page = () => {
	return (
		<div>
			<SiteHeader title={"Primary Health Centers"} icon={IconHomePlus} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<div className="flex items-center justify-end">
					<Button>Add new</Button>
				</div>
				<Card className="gap-0 py-0 mt-4">
					<CardContent className="px-0">
						<PHCsTable />
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default page;

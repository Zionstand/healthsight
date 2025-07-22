import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import { RolesTable } from "./_components/RolesTable";
import { SiteHeader } from "../../_components/sidebar/site-header";
import { Tag } from "lucide-react";

const page = () => {
	return (
		<div>
			<SiteHeader title={"Roles"} icon={Tag} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<div className="flex items-center justify-end">
					<Button>Add new role</Button>
				</div>
				<Card className="gap-0 py-0 mt-4">
					<CardContent className="px-0">
						<RolesTable />
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default page;

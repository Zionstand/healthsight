import { Separator } from "@/components/ui/separator";
import React from "react";
import { UsersTable } from "./_components/UsersTable";

const page = () => {
	return (
		<div>
			<h1 className="font-semibold mb-2 text-3xl md:text-4xl">
				User management
			</h1>
			<Separator className="bg-primary" />
			<UsersTable />
		</div>
	);
};

export default page;

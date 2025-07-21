import { Hospital } from "lucide-react";
import Link from "next/link";
import React from "react";

export const AdminLogo = () => {
	return (
		<Link
			href="/dashboard"
			className="font-semibold text-2xl flex items-center justify-start gap-2 text-white"
		>
			<Hospital className="size-8 inline-block" />
			PHC Management
		</Link>
	);
};

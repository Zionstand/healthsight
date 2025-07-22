import { HeartPulse } from "lucide-react";
import Link from "next/link";

export const DirectorLogo = () => {
	return (
		<Link
			href="/director/dashboard"
			className="font-semibold text-2xl flex items-center justify-start gap-2 text-white"
		>
			<HeartPulse className="size-8 inline-block" />
			Health Dashboard
		</Link>
	);
};

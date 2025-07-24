import React from "react";
import { ReactNode } from "react";
import { Steps } from "./_components/Steps";
import { SiteHeader } from "@/app/(director)/_components/sidebar/site-header";

const layout = ({ children }: { children: ReactNode }) => {
	return (
		<div>
			<SiteHeader />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<Steps />
				{children}
			</div>
		</div>
	);
};

export default layout;

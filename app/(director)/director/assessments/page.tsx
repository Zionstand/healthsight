import React from "react";
import { SiteHeader } from "../../_components/sidebar/site-header";
import { AssessmentSelectionForm } from "./_components/AssessmentSelectionForm";

const page = () => {
	return (
		<div>
			<SiteHeader title="PHC Assessment Selection" />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<div>
					<h1 className="text-3xl font-bold">
						Welcome to the PHC Assessment Menu
					</h1>
					<p className="text-muted-foreground text-sm">
						Please select the location and assessment period
						details.
					</p>
				</div>
				<AssessmentSelectionForm />
			</div>
		</div>
	);
};

export default page;

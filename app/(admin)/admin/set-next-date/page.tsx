import { Calendar } from "lucide-react";
import React from "react";
import { SiteHeader } from "../../_components/sidebar/site-header";
import { AssessmentCards } from "./_components/AssessmentCards";
import { CreateNewAssessment } from "./_components/CreateNewAssessment";
import { AssessmentPeriods } from "./_components/AssessmentPeriods";

const page = () => {
	return (
		<div>
			<SiteHeader title={"General Assessment Settings"} icon={Calendar} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<AssessmentCards />
				<CreateNewAssessment />
				<AssessmentPeriods />
			</div>
		</div>
	);
};

export default page;

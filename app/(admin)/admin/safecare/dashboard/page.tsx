import { SiteHeader } from "@/app/(admin)/_components/sidebar/site-header";
import { ShieldHalf } from "lucide-react";
import { AssessmentCards } from "../../set-next-date/_components/AssessmentCards";
import { CreateNewAssessment } from "../../set-next-date/_components/CreateNewAssessment";
import { AssessmentPeriods } from "../../set-next-date/_components/AssessmentPeriods";

const page = () => {
	return (
		<div>
			<SiteHeader title={"SafeCare settings"} icon={ShieldHalf} />
			<div className="py-4 md:gap-6 md:py-6 px-4 lg:px-6">
				<AssessmentCards />
				<CreateNewAssessment />
				<AssessmentPeriods />
			</div>
		</div>
	);
};

export default page;

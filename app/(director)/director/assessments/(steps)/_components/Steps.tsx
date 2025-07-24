import {
	Stepper,
	StepperDescription,
	StepperIndicator,
	StepperItem,
	StepperSeparator,
	StepperTitle,
	StepperTrigger,
} from "@/components/ui/stepper";

const steps = [
	{
		step: 1,
		title: "Operating Schedule",
		description: "Desc for step one",
	},
	{
		step: 2,
		title: "Consulting Room",
		description: "Desc for step two",
	},
	{
		step: 3,
		title: "Treatment Room",
		description: "Desc for step three",
	},
	{
		step: 4,
		title: "Labour Ward/Activities",
		description: "Desc for step three",
	},
	{
		step: 5,
		title: "Observation Room/Activities",
		description: "Desc for step three",
	},
	{
		step: 6,
		title: "Inpatient Wards/Activities",
		description: "Desc for step three",
	},
	{
		step: 7,
		title: "Emergency Services",
		description: "Desc for step three",
	},
	{
		step: 8,
		title: "Laboratory Services",
		description: "Desc for step three",
	},
	{
		step: 9,
		title: "Immunization Activities",
		description: "Desc for step three",
	},
	{
		step: 10,
		title: "Health Information Management",
		description: "Desc for step three",
	},
	{
		step: 11,
		title: "Pharmacy/ Pharmaceutical Services",
		description: "Desc for step three",
	},
	{
		step: 12,
		title: "HIV Services",
		description: "Desc for step three",
	},
];

export function Steps() {
	return (
		<div className="py-8">
			<div className="space-y-8 text-center overflow-hidden">
				<Stepper className="flex-wrap gap-y-8" defaultValue={2}>
					{steps.map(({ step, title, description }) => (
						<StepperItem
							key={step}
							step={step}
							className="relative flex-1 flex-col!"
						>
							<StepperTrigger className="flex-col gap-3 rounded">
								<StepperIndicator />
								<div className="space-y-0.5 px-2">
									<StepperTitle className="truncate line-clamp-1">
										{title}
									</StepperTitle>
								</div>
							</StepperTrigger>
							{step < steps.length && (
								<StepperSeparator className="absolute inset-x-0 top-3 left-[calc(50%+0.75rem+0.125rem)] -order-1 m-0 -translate-y-1/2 group-data-[orientation=horizontal]/stepper:w-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=horizontal]/stepper:flex-none" />
							)}
						</StepperItem>
					))}
				</Stepper>
			</div>
		</div>
	);
}

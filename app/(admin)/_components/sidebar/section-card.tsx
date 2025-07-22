import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
	title: string;
	number: string;
	icon: any;
	bgColor: string;
}

export const SectionCard = ({ title, number, icon, bgColor }: Props) => {
	const Icon = icon;
	return (
		<Card className={cn("@container/card border", bgColor)}>
			<CardHeader className="flex items-center justify-between gap-0.5">
				<div>
					<CardDescription className="text-white font-medium text-sm">
						{title}
					</CardDescription>
					<CardTitle className="text-white text-4xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2.5">
						{number}
					</CardTitle>
				</div>
				<Button size="icon" variant={"ghost"}>
					<Icon className="size-6 text-white" />
				</Button>
			</CardHeader>
		</Card>
	);
};

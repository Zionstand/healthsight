import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import React from "react";

interface Props {
	title: string;
	number: string;
	icon: any;
	bgColor: string;
}

export const AssessmentCard = ({ title, number, icon, bgColor }: Props) => {
	const Icon = icon;
	return (
		<Card className={cn("@container/card border", bgColor)}>
			<CardHeader className="flex items-start justify-between gap-0.5">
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

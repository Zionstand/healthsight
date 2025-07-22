import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Pen, Trash } from "lucide-react";
import Image from "next/image";

const items = [
	{
		id: "PT001",
		name: "Alex Thompson",
		time: "10:00am",
		reason: "Routine Checkup",
		lga: "Ifako-Ijaiye LGA",
		status: "approved",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
	{
		id: "PT002",
		name: "Sarah Chen",
		time: "10:00am",
		reason: "Routine Checkup",
		lga: "Ifako-Ijaiye LGA",
		status: "approved",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
	{
		id: "PT004",
		name: "Maria Garcia",
		time: "10:00am",
		reason: "Routine Checkup",
		lga: "Ifako-Ijaiye LGA",
		status: "approved",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
	{
		id: "PT005",
		name: "David Kim",
		time: "10:00am",
		reason: "Routine Checkup",
		lga: "Ifako-Ijaiye LGA",
		status: "rejected",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
];

export const AppointmentTable = () => {
	return (
		<Table>
			<TableHeader>
				<TableRow className="hover:bg-transparent h-14">
					<TableHead>ID</TableHead>
					<TableHead>Patient</TableHead>
					<TableHead>Time</TableHead>
					<TableHead>Reason</TableHead>
					<TableHead className="text-right">Actions</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{items.map((item) => (
					<TableRow className="h-20" key={item.id}>
						<TableCell>{item.id}</TableCell>
						<TableCell>
							<div className="flex items-center gap-3">
								<Image
									className="rounded-full size-[35px] object-cover"
									src={item.image}
									width={1000}
									height={1000}
									alt={item.name}
								/>
								<p className="font-medium text-base">
									{item.name}
								</p>
							</div>
						</TableCell>
						<TableCell>{item.time}</TableCell>
						<TableCell>{item.reason}</TableCell>
						<TableCell>
							<div className="flex items-center justify-end gap-0.5">
								<Button size="icon">
									<Pen />
								</Button>
								<Button size="icon" variant={"destructive"}>
									<Trash />
								</Button>
							</div>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
};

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
		id: "1",
		name: "Alex Thompson",
		role: "Admin",
		phc: "Sango PHC",
		lga: "Ifako-Ijaiye LGA",
		status: "approved",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
	{
		id: "2",
		name: "Sarah Chen",
		role: "Admin",
		phc: "Sango PHC",
		lga: "Ifako-Ijaiye LGA",
		status: "approved",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
	{
		id: "4",
		name: "Maria Garcia",
		role: "Quality Improvement Personnel",
		phc: "Sango PHC",
		lga: "Ifako-Ijaiye LGA",
		status: "approved",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
	{
		id: "5",
		name: "David Kim",
		role: "Director",
		phc: "Sango PHC",
		lga: "Ifako-Ijaiye LGA",
		status: "rejected",
		username: "@alexthompson",
		image: "/assets/images/user.jpeg",
	},
];

export const UsersTable = () => {
	return (
		<Card className="py-0 mt-8">
			<Table>
				<TableHeader>
					<TableRow className="hover:bg-transparent h-14">
						<TableHead>Name</TableHead>
						<TableHead>Role</TableHead>
						<TableHead>PHC</TableHead>
						<TableHead>LGA</TableHead>
						<TableHead>Status</TableHead>
						<TableHead className="text-right">Actions</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{items.map((item) => (
						<TableRow className="h-20" key={item.id}>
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
							<TableCell>
								<Badge>{item.role}</Badge>
							</TableCell>
							<TableCell>{item.phc}</TableCell>
							<TableCell>{item.lga}</TableCell>
							<TableCell>
								<Badge
									variant={
										item.status === "approved"
											? "success"
											: "destructive"
									}
									className="capitalize"
								>
									{item.status}
								</Badge>
							</TableCell>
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
		</Card>
	);
};

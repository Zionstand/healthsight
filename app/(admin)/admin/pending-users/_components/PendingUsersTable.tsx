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
		fullName: "Alex Thompson",
		email: "alex@gmail.com",
		phone: "09022882288",
		lga: "Ifako-Ijaiye LGA",
		phc: "Sango PHC",
	},
	{
		id: "2",
		fullName: "Alex Thompson",
		email: "alex@gmail.com",
		phone: "09022882288",
		lga: "Ifako-Ijaiye LGA",
		phc: "Sango PHC",
	},
	{
		id: "4",
		fullName: "Alex Thompson",
		email: "alex@gmail.com",
		phone: "09022882288",
		lga: "Ifako-Ijaiye LGA",
		phc: "Sango PHC",
	},
	{
		id: "5",
		fullName: "Alex Thompson",
		email: "alex@gmail.com",
		phone: "09022882288",
		lga: "Ifako-Ijaiye LGA",
		phc: "Sango PHC",
	},
];

export const PendingUsersTable = () => {
	return (
		<Table>
			<TableHeader>
				<TableRow className="hover:bg-transparent h-14">
					<TableHead>Full name</TableHead>
					<TableHead>Email</TableHead>
					<TableHead>Phone</TableHead>
					<TableHead>LGA</TableHead>
					<TableHead>PHC</TableHead>
					<TableHead className="text-right">Actions</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{items.map((item) => (
					<TableRow className="h-20" key={item.id}>
						<TableCell>{item.fullName}</TableCell>
						<TableCell>{item.email}</TableCell>
						<TableCell>{item.phone}</TableCell>
						<TableCell>{item.lga}</TableCell>
						<TableCell>{item.phc}</TableCell>
						<TableCell>
							<div className="flex items-center justify-end gap-0.5">
								<Button variant={"success"}>Approve</Button>
								<Button variant={"destructive"}>Reject</Button>
							</div>
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
};

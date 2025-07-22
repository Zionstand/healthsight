import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Pen, Trash } from "lucide-react";

const items = [
	{
		id: "1",
		name: "Sango PHC",
		lga: "Agege LGA",
		status: "functional",
	},
	{
		id: "2",
		name: "Sango PHC",
		lga: "Agege LGA",
		status: "functional",
	},
	{
		id: "3",
		name: "Sango PHC",
		lga: "Agege LGA",
		status: "non-functional",
	},
];

export const PHCsTable = () => {
	return (
		<Table>
			<TableHeader className="px-6">
				<TableRow className="hover:bg-transparent h-14 px-6">
					<TableHead>Name</TableHead>
					<TableHead>LGA</TableHead>
					<TableHead>Status</TableHead>
					<TableHead className="text-right">Actions</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{items.map((item) => (
					<TableRow className="h-20" key={item.id}>
						<TableCell className="flex-1">{item.name}</TableCell>
						<TableCell>{item.lga}</TableCell>
						<TableCell>
							<Badge
								variant={
									item.status === "functional"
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
	);
};

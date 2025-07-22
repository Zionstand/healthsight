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
		name: "Admin",
		createdAt: "14th Jan 2025",
	},
	{
		id: "2",
		name: "Permanent secretary",
		createdAt: "14th Jan 2025",
	},
	{
		id: "4",
		name: "Medical Officer",
		createdAt: "14th Jan 2025",
	},
];

export const RolesTable = () => {
	return (
		<Table>
			<TableHeader>
				<TableRow className="hover:bg-transparent h-14">
					<TableHead>ID</TableHead>
					<TableHead>Role name</TableHead>
					<TableHead>Created at</TableHead>
					<TableHead className="text-right">Actions</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{items.map((item) => (
					<TableRow className="h-20" key={item.id}>
						<TableCell>{item.id}</TableCell>
						<TableCell>{item.name}</TableCell>
						<TableCell>{item.createdAt}</TableCell>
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

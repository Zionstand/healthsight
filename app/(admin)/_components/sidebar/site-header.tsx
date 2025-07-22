import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, LogOut, ShieldHalf, User } from "lucide-react";

interface Props {
	icon?: any;
	title?: string;
}

export function SiteHeader({ title, icon }: Props) {
	const Icon = icon;
	return (
		<header className="flex shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) h-20">
			<div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
				<SidebarTrigger className="-ml-1" />
				<Separator
					orientation="vertical"
					className="data-[orientation=vertical]:h-4"
				/>
				{title && (
					<div className="flex items-center justify-between gap-0.5">
						<Icon className="md:hidden text-primary size-6 inline-block" />{" "}
						<h1 className="font-semibold text-xl">{title}</h1>
					</div>
				)}
				<div className="ml-auto flex items-center gap-4">
					<Button
						variant="ghost"
						size="icon"
						className="hidden sm:flex"
					>
						<Bell />
					</Button>
					<Button
						variant="ghost"
						size="icon"
						className="hidden sm:flex"
					>
						<User />
					</Button>
					<Button variant={"ghost"}>
						<LogOut />
						Logout
					</Button>
				</div>
			</div>
		</header>
	);
}

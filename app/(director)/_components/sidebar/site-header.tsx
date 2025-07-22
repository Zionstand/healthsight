import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, LogOut, ShieldHalf, User } from "lucide-react";

interface Props {
	title?: string;
	description?: string;
}

export function SiteHeader({ title, description }: Props) {
	return (
		<header className="flex shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) h-20">
			<div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
				<SidebarTrigger className="-ml-1" />
				<Separator
					orientation="vertical"
					className="data-[orientation=vertical]:h-4"
				/>
				<div>
					{title && (
						<h1 className="font-semibold text-xl">{title}</h1>
					)}
					{description && (
						<p className="text-muted-foreground text-sm">
							{description}
						</p>
					)}
				</div>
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

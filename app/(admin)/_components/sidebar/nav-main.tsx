"use client";

import { IconCirclePlusFilled, IconMail, type Icon } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
	SidebarGroup,
	SidebarGroupContent,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function NavMain({
	items,
}: {
	items: {
		title: string;
		slug: string;
		icon: Icon;
	}[];
}) {
	const pathname = usePathname();

	return (
		<SidebarGroup>
			<SidebarGroupContent className="flex flex-col gap-2">
				<SidebarMenu>
					{items.map(({ title, slug, icon }) => {
						const Icon = icon;
						return (
							<SidebarMenuItem key={title}>
								<Button
									className={cn(
										"w-full text-left justify-start text-white",
										pathname.startsWith(slug) &&
											"bg-gray-400"
									)}
									variant={"ghost"}
									asChild
								>
									<Link href={slug}>
										<Icon />
										<span>{title}</span>
									</Link>
								</Button>
							</SidebarMenuItem>
						);
					})}
				</SidebarMenu>
			</SidebarGroupContent>
		</SidebarGroup>
	);
}

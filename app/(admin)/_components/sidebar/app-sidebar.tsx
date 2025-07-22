"use client";

import * as React from "react";
import {
	IconCamera,
	IconChartBar,
	IconDashboard,
	IconDatabase,
	IconFileAi,
	IconFileDescription,
	IconFileWord,
	IconFolder,
	IconHelp,
	IconHomePlus,
	IconInnerShadowTop,
	IconListDetails,
	IconReport,
	IconSearch,
	IconSettings,
	IconTag,
	IconUser,
	IconUserPlus,
	IconUsers,
	IconUsersGroup,
	IconUsersPlus,
} from "@tabler/icons-react";

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import { NavUser } from "./nav-user";
import { AdminLogo } from "../AdminLogo";
import { CircleGauge } from "lucide-react";

const data = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "/avatars/shadcn.jpg",
	},
	navMain: [
		{
			title: "Dashboard",
			slug: "/admin/dashboard",
			icon: CircleGauge,
		},
		{
			title: "Users",
			slug: "/admin/users",
			icon: IconUsersGroup,
		},
		{
			title: "Roles",
			slug: "/admin/roles",
			icon: IconTag,
		},
		{
			title: "PHCs",
			slug: "/admin/phcs",
			icon: IconHomePlus,
		},
		{
			title: "Create Directors",
			slug: "/admin/directors/create",
			icon: IconUsersPlus,
		},
		{
			title: "View pending user",
			slug: "/admin/pending-users",
			icon: IconUser,
		},
		{
			title: "Set General Assessment Date",
			slug: "/admin/set-next-date",
			icon: IconUser,
		},
		{
			title: "Set Safecare Assessment Date",
			slug: "/admin/safecare/dashboard",
			icon: IconUser,
		},
	],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar className="bg-[#2D4052]" collapsible="offcanvas" {...props}>
			<SidebarHeader>
				<SidebarMenu className="pt-4">
					<SidebarMenuItem>
						<SidebarMenuButton
							asChild
							className="data-[slot=sidebar-menu-button]:!p-1.5"
						>
							<AdminLogo />
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent className="pt-4">
				<NavMain items={data.navMain} />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={data.user} />
			</SidebarFooter>
		</Sidebar>
	);
}

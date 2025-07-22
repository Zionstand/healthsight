"use client";

import * as React from "react";
import {
	AudioWaveform,
	BookOpen,
	Bot,
	Calendar,
	ChartNoAxesCombined,
	Command,
	Frame,
	GalleryVerticalEnd,
	Home,
	ListTodo,
	Mail,
	Map,
	PieChart,
	Settings,
	Settings2,
	ShieldHalf,
	SquareActivity,
	SquareTerminal,
} from "lucide-react";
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
import { CircleGauge } from "lucide-react";
import { DirectorLogo } from "../DirectorLogo";

const data = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "/avatars/shadcn.jpg",
	},
	teams: [
		{
			name: "Acme Inc",
			logo: GalleryVerticalEnd,
			plan: "Enterprise",
		},
		{
			name: "Acme Corp.",
			logo: AudioWaveform,
			plan: "Startup",
		},
		{
			name: "Evil Corp.",
			logo: Command,
			plan: "Free",
		},
	],
	navMain: [
		{
			title: "Dashboard",
			slug: "/director/dashboard",
			icon: Home,
		},
		{
			title: "Patients",
			slug: "/director/patients",
			icon: Home,
		},
		{
			title: "Appointments",
			slug: "/director/appointments",
			icon: Calendar,
		},
		{
			title: "Assessments",
			slug: "/director/assessments",
			icon: SquareActivity,
		},
		{
			title: "Safecare",
			slug: "/director/safecare",
			icon: ShieldHalf,
		},
		{
			title: "Tasks",
			slug: "/director/tasks",
			icon: ListTodo,
		},
		{
			title: "Reports",
			slug: "/director/reports",
			icon: ChartNoAxesCombined,
		},
		{
			title: "Messages",
			slug: "/director/messages",
			icon: Mail,
		},
		{
			title: "Settings",
			slug: "/director/settings",
			icon: Settings,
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
							<DirectorLogo />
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

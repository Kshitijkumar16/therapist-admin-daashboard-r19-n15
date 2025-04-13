import DesktopSidebar from "@/components/layout/desktop-sidebar";
import React from "react";
import { getCurrent } from "../actions";
import { redirect } from "next/navigation";
import SidebarPadding from "@/components/layout/sidebar-padding";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	const user = await getCurrent();

	if (!user) redirect("/login");

	return (
		<div className='flex h-screen relative'>
			<div className='pl-[20px] pr-[28px] z-0 overflow-hidden fixed left-0 top-0'>
				<DesktopSidebar />
			</div>

			<SidebarPadding />
			<div className='z-10 bg-black py-[24px] hide-scrollbar pl-[20px] pr-[52px] w-full max-h-screen'>
				<div className='pt-[80px] w-full'>{children}</div>
			</div>
		</div>
	);
};

export default DashboardLayout;

import DesktopSidebar from "@/components/layout/desktop-sidebar";
import Topbar from "@/components/layout/topbar";
import React from "react";
import { getCurrent } from "../actions";
import { redirect } from "next/navigation";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	const user = await getCurrent();

	if (!user) redirect("/login");

	return (
		<div className='flex'>
			<div className=''>
				<DesktopSidebar />
			</div>

			<div className='w-full pl-[40px] pr-[52px]'>
				<Topbar data={{ name: user?.name }} />
				{children}
			</div>
		</div>
	);
};

export default DashboardLayout;

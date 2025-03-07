import DesktopSidebar from "@/components/layout/desktop-sidebar";
import Topbar from "@/components/layout/topbar";
import React from "react";
import { getCurrent } from "../actions";
import { redirect } from "next/navigation";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	const user = await getCurrent();

	if (!user) redirect("/login");

	return (
		<div className='flex h-screen'>
			<div className=''>
				<DesktopSidebar />
			</div>

			<div className='max-h-screen overflow-hidden w-full '>
				<div className='min-h-[88px] h-[88px]'>
					<Topbar data={{ name: user?.name }} />
				</div>
				<div className='overflow-y-scroll max-h-[calc(100vh-88px)] py-[40px] hide-scrollbar pl-[32px] pr-[52px]'>
					{children}
				</div>
			</div>
		</div>
	);
};

export default DashboardLayout;

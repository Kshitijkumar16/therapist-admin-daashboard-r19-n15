import DesktopSidebar from "@/components/layout/desktop-sidebar";
import React from "react";
import { getCurrentUser } from "../../server-queries/getCurrentUser";
import { redirect } from "next/navigation";
import SidebarPadding from "@/components/layout/sidebar-padding";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
	const user = await getCurrentUser();

	if (!user) redirect("/login");

	return (
		<div className='flex relative'>
			<div className='pl-[20px] z-[777] bg-black fixed left-0 top-0'>
				<DesktopSidebar />
			</div>

			<SidebarPadding />
			<div className='hide-scrollbar pr-[52px] w-full max-h-screen'>
				<div className='w-full'>
					{children}
					<div className='h-[64px] w-full flex justify-between items-center'>
						<p className='b-text text-zinc-600'>Admin dashboard</p>
						<p className='b-text text-zinc-600'>
							&copy; 2025 &nbsp;&nbsp;&nbsp; Modern Therapist
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DashboardLayout;

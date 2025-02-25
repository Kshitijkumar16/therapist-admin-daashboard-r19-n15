import { getCurrent } from "@/app/actions";
import { icons, images } from "@/constants";
import { DashboardTabs } from "@/constants/dashboard-index";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import NavTabs from "./nav-tabs";

const DesktopSidebar = async () => {
	const user = await getCurrent();

	return (
		<div className='min-h-screen flex flex-col justify-between border-r border-r-white/10 min-w-[320px]'>
			{/* logo */}
			<div className='pt-[32px] pb-[28px] flex items-center px-6 gap-[16px] h-[88px] border-b border-b-white/10'>
				<div className='select-none border-[0.5px] border-white h-[44px] w-[44px] rounded-full flex justify-center items-center'>
					<p className='text-white font-branch'>Mt.</p>
				</div>
				<div className=''>
					<p className='font-branch text-white text-lg tracking-wide'>
						Modern Therapist
					</p>
					<p className='font-mona text-white/40 text-sm tracking-wide'>
						Admin side management
					</p>
				</div>
			</div>

			{/* tabs */}
			<NavTabs />

			{/* account */}
			<div>
				{/* acc info */}
				<Link
					href={"/profile"}
					className={cn(
						"flex items-center gap-[24px]",
						"transition-colors duration-300 ease-in-out",
						"pt-[44px] pb-[32px] hover:bg-white/[0.03] px-6"
					)}
				>
					<div className='flex items-center gap-[16px]'>
						<div className=''>
							<Image
								src={images.kshitij}
								alt=''
								className='h-[40px] w-[40px] object-cover object-center rounded-full'
							/>
						</div>
						<div className=''>
							<div className='flex items-center'>
								<p className='text-white leading-none font-mona text-sm tracking-wide font-light capitalize'>
									{user?.name} Pantawane
								</p>
								<Image
									src={icons.blueTick}
									alt=''
									className='object-cover object-center size-[20px]'
								/>
							</div>
							<p className='text-white leading-none font-mona text-sm tracking-wide font-light text-white/30 mt-1'>
								{user?.email}
							</p>
						</div>
					</div>
				</Link>
			</div>
		</div>
	);
};

export default DesktopSidebar;

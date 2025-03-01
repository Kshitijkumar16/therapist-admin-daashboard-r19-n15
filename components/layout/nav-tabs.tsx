"use client";
import { DashboardTabs } from "@/constants/dashboard-index";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavTabs = () => {
	const pathName = usePathname();

	return (
		<div className='h-full flex flex-col justify-start items-start gap-y-[16px] flex-grow border-b border-b-zinc-800 py-[44px] px-6 overflow-y-scroll hide-scrollbar'>
			{DashboardTabs.map((tab) => (
				<Link
					key={tab.title}
					href={tab.href}
					className={cn(
						"flex items-center group w-[240px]",
						"transition-all duration-200 ease-in-out",
						"h-[56px] border rounded-[16px] px-5",
						pathName === tab.href
							? "border-white/90"
							: "border-zinc-800 hover:border-white/90"
					)}
				>
					<div className='flex items-center gap-6'>
						<Image
							src={tab.icon}
							alt=''
							className={cn(
								"object-cover object-center size-[16px]",
								"transition-all duration-200 ease-in-out",
								pathName === tab.href
									? "opacity-100"
									: "opacity-20 group-hover:opacity-100"
							)}
						/>
						<p
							className={cn(
								"b-text",
								"transition-all duration-200 ease-in-out",
								pathName === tab.href
									? "text-white"
									: "text-zinc-500 group-hover:text-white"
							)}
						>
							{tab.title}
						</p>
					</div>
				</Link>
			))}
		</div>
	);
};

export default NavTabs;

"use client";
import { DashboardTabs } from "@/constants/dashboard-index";
import { cn } from "@/lib/utils";
import { NavTabsTitles } from "@/types";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const NavTabs = () => {
	const pathName = usePathname();

	const [isCLicked, setIsClicked] = useState<boolean>(false);
	const [cLickedTitle, setClickedTitle] = useState<NavTabsTitles | null>(null);

	useEffect(() => {
		setIsClicked(false);
	}, [pathName]);

	return (
		<div className='h-full flex flex-col justify-start items-start gap-y-[16px] flex-grow border-b border-b-zinc-800 py-[40px] px-6 overflow-y-scroll hide-scrollbar'>
			{DashboardTabs.map((tab) => (
				<Link
					key={tab.title}
					href={tab.href}
					onClick={() => {
						setIsClicked(true);
						setClickedTitle(tab.title);
					}}
					className={cn(
						"flex items-center group w-[240px]",
						"transition-all duration-200 ease-in-out",
						"h-[56px] border rounded-[16px] px-5",
						pathName.includes(tab.href)
							? "border-white/90 cursor-default"
							: "border-zinc-800 hover:border-white/90"
					)}
				>
					<div className='flex items-center gap-6'>
						{isCLicked === true &&
						cLickedTitle === tab.title &&
						!pathName.includes(tab.href) ? (
							<Loader className='inline stroke-1 dc-icon animate-spin' />
						) : (
							<Image
								src={tab.icon}
								alt=''
								className={cn(
									"object-cover object-center size-[16px]",
									"transition-all duration-200 ease-in-out",
									pathName.includes(tab.href)
										? "opacity-100"
										: "opacity-20 group-hover:opacity-100"
								)}
							/>
						)}
						<p
							className={cn(
								"b-text",
								"transition-all duration-200 ease-in-out",
								pathName.includes(tab.href)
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

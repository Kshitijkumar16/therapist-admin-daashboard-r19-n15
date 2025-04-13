"use client";
import { icons, images } from "@/constants";
import { DashboardTabs } from "@/constants/dashboard-index";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { cn } from "@/lib/utils";
import { NavTabsTitles } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const NavTabs = () => {
	const pathName = usePathname();

	const { collapse, toggleCollapse } = useCollapseSidebar();

	const [showCollapser, setShowCollapser] = useState<boolean>(false);

	const [isCLicked, setIsClicked] = useState<boolean>(false);
	const [cLickedTitle, setClickedTitle] = useState<NavTabsTitles | null>(null);

	useEffect(() => {
		setIsClicked(false);
	}, [pathName]);

	return (
		<div
			className={cn(
				"flex flex-col gap-2 flex-grow overflow-y-scroll hide-scrollbar"
			)}
		>
			<Link
				key={"Home"}
				href={"/dashboard"}
				onClick={() => {
					setIsClicked(true);
					setClickedTitle("Home");
				}}
				className={cn(
					"flex items-center group w-full py-4 rounded-full",
					"transition-all duration-200 ease-in-out",
					"",
					pathName.includes("/dashboard")
						? "bg-zinc-950 cursor-default"
						: "hover:bg-zinc-950/50 "
				)}
			>
				<motion.div
					initial={{ paddingLeft: 20, marginLeft: 0 }}
					animate={{
						paddingLeft: collapse === true ? 20 : 20,
						maxWidth: collapse === true ? "60px" : "auto",
					}}
					className='flex items-center gap-4'
				>
					{isCLicked === true &&
					cLickedTitle === "Home" &&
					!pathName.includes("/dashboard") ? (
						<Loader className='inline stroke-1 dc-icon animate-spin' />
					) : (
						<Image
							src={icons.home}
							alt=''
							className={cn(
								"object-cover object-center size-[24px] -translate-x-[1px]",
								"transition-all duration-200 ease-in-out",
								pathName.includes("/dashboard")
									? "opacity-100"
									: "opacity-50 group-hover:opacity-100"
							)}
						/>
					)}
					<AnimatePresence>
						{collapse === false && (
							<motion.p
								initial={{ width: 0, opacity: 0 }}
								animate={{ width: "auto", opacity: 1 }}
								exit={{ width: 0, opacity: 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className={cn(
									"tab-link-text",
									"transition-all duration-200 ease-in-out",
									pathName.includes("/dashboard")
										? "text-white"
										: "text-zinc-500 group-hover:text-white"
								)}
							>
								Home
							</motion.p>
						)}
					</AnimatePresence>
				</motion.div>
			</Link>

			{/*  */}
			{DashboardTabs.map((tab) => (
				<Link
					key={tab.title}
					href={tab.href}
					onClick={() => {
						setIsClicked(true);
						setClickedTitle(tab.title);
					}}
					className={cn(
						"flex items-center group w-full py-4 rounded-full",
						"transition-all duration-200 ease-in-out",
						"",
						pathName.includes(tab.href)
							? "bg-zinc-950 cursor-default"
							: "hover:bg-zinc-950/50 "
					)}
				>
					<motion.div
						initial={{ paddingLeft: 20, marginLeft: 0 }}
						animate={{
							paddingLeft: collapse === true ? 20 : 20,
							maxWidth: collapse === true ? "60px" : "auto",
						}}
						className='flex items-center gap-4'
					>
						{isCLicked === true &&
						cLickedTitle === tab.title &&
						!pathName.includes(tab.href) ? (
							<Loader className='inline stroke-1 dc-icon animate-spin' />
						) : (
							<Image
								src={tab.icon}
								alt=''
								className={cn(
									"object-cover object-center size-[24px] -translate-x-[1px]",
									"transition-all duration-200 ease-in-out",
									pathName.includes(tab.href)
										? "opacity-100"
										: "opacity-50 group-hover:opacity-100"
								)}
							/>
						)}
						<AnimatePresence>
							{collapse === false && (
								<motion.p
									initial={{ width: 0, opacity: 0 }}
									animate={{ width: "auto", opacity: 1 }}
									exit={{ width: 0, opacity: 0 }}
									transition={{ duration: 0.3, ease: "easeInOut" }}
									className={cn(
										"tab-link-text",
										"transition-all duration-200 ease-in-out",
										pathName.includes(tab.href)
											? "text-white"
											: "text-zinc-500 group-hover:text-white"
									)}
								>
									{tab.title}
								</motion.p>
							)}
						</AnimatePresence>
					</motion.div>
				</Link>
			))}
		</div>
	);
};

export default NavTabs;

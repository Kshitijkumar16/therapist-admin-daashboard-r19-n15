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

	const { collapse } = useCollapseSidebar();

	const [isCLicked, setIsClicked] = useState<boolean>(false);
	const [cLickedTitle, setClickedTitle] = useState<NavTabsTitles | null>(null);

	useEffect(() => {
		setIsClicked(false);
	}, [pathName]);

	return (
		<motion.div
			animate={collapse === true ? "collapsed" : "full"}
			variants={{
				collapsed: {
					borderRadius: "999px",
					transition: { duration: 0.5, delay: 0.3, ease: "easeInOut" },
				},
				full: {
					borderRadius: "24px",
					transition: { duration: 0 },
				},
			}}
			className={cn(
				"flex flex-col bg-zinc-950 overflow-y-scroll hide-scrollbar py-[8px] w-full"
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
					"flex items-center group w-full rounded-full",
					"transition-all duration-200 ease-in-out",
					"pl-4 py-3",
					pathName.includes("/dashboard") && "cursor-default"
				)}
			>
				<div className='flex items-center'>
					{isCLicked === true &&
					cLickedTitle === "Home" &&
					!pathName.includes("/dashboard") ? (
						<Loader className='inline stroke-1 dc-icon animate-spin mr-1' />
					) : (
						<Image
							src={icons.home}
							alt=''
							className={cn(
								"object-cover object-center size-[24px] -translate-x-[1px]",
								"transition-all duration-200 ease-in-out",
								pathName.includes("/dashboard")
									? "opacity-100"
									: "opacity-30 group-hover:opacity-100"
							)}
						/>
					)}
					<AnimatePresence>
						{collapse === false && (
							<motion.p
								initial={{ width: "240px", opacity: 0 }}
								animate={{ width: "auto", opacity: 1 }}
								exit={{ width: 0, opacity: 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className={cn(
									"tab-link-text",
									"transition-all duration-200 ease-in-out ",
									pathName.includes("/dashboard")
										? "text-white"
										: "text-zinc-500 group-hover:text-white"
								)}
							>
								&nbsp;&nbsp;&nbsp;&nbsp;Home
							</motion.p>
						)}
					</AnimatePresence>
				</div>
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
						"flex pl-4 items-center group w-full py-4 rounded-full",
						"transition-all duration-200 ease-in-out",
						pathName.includes(tab.href) && "cursor-default"
					)}
				>
					<motion.div
						animate={{
							maxWidth: collapse === true ? "56px" : "auto",
						}}
						className='flex items-center'
					>
						{isCLicked === true &&
						cLickedTitle === tab.title &&
						!pathName.includes(tab.href) ? (
							<Loader className='inline stroke-1 dc-icon animate-spin mr-1' />
						) : (
							<Image
								src={tab.icon}
								alt=''
								className={cn(
									"object-cover object-center size-[24px] -translate-x-[1px]",
									"transition-all duration-200 ease-in-out",
									pathName.includes(tab.href)
										? "opacity-100"
										: "opacity-25 group-hover:opacity-100"
								)}
							/>
						)}
						<AnimatePresence>
							{collapse === false && (
								<motion.p
									initial={{ width: "240px", opacity: 0 }}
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
									&nbsp;&nbsp;&nbsp;&nbsp;{tab.title}
								</motion.p>
							)}
						</AnimatePresence>
					</motion.div>
				</Link>
			))}
			<Link
				key={"Workshops"}
				href={"/workshops"}
				onClick={() => {
					setIsClicked(true);
					setClickedTitle("Workshops");
				}}
				className={cn(
					"flex items-center group w-full rounded-full",
					"transition-all duration-200 ease-in-out",
					"pl-4 py-4",
					pathName.includes("/workshops") && "cursor-default"
				)}
			>
				<div className='flex items-center'>
					{isCLicked === true &&
					cLickedTitle === "Home" &&
					!pathName.includes("/workshops") ? (
						<Loader className='inline stroke-1 dc-icon animate-spin mr-1' />
					) : (
						<Image
							src={icons.events}
							alt=''
							className={cn(
								"object-cover object-center size-[24px] -translate-x-[1px]",
								"transition-all duration-200 ease-in-out",
								pathName.includes("/workshops")
									? "opacity-100"
									: "opacity-30 group-hover:opacity-100"
							)}
						/>
					)}
					<AnimatePresence>
						{collapse === false && (
							<motion.p
								initial={{ width: "240px", opacity: 0 }}
								animate={{ width: "auto", opacity: 1 }}
								exit={{ width: 0, opacity: 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className={cn(
									"tab-link-text",
									"transition-all duration-200 ease-in-out ",
									pathName.includes("/workshops")
										? "text-white"
										: "text-zinc-500 group-hover:text-white"
								)}
							>
								&nbsp;&nbsp;&nbsp;&nbsp;Workshops
							</motion.p>
						)}
					</AnimatePresence>
				</div>
			</Link>

			{/* settings */}
			<Link
				key={"Settings"}
				href={"/settings"}
				onClick={() => {
					setIsClicked(true);
					setClickedTitle("Settings");
				}}
				className={cn(
					"flex items-center group w-full rounded-full",
					"transition-all duration-200 ease-in-out",
					"pl-4 py-4",
					pathName.includes("/settings") && "cursor-default"
				)}
			>
				<div className='flex items-center'>
					{isCLicked === true &&
					cLickedTitle === "Home" &&
					!pathName.includes("/settings") ? (
						<Loader className='inline stroke-1 dc-icon animate-spin mr-1' />
					) : (
						<Image
							src={icons.settings}
							alt=''
							className={cn(
								"object-cover object-center size-[24px] -translate-x-[1px]",
								"transition-all duration-200 ease-in-out",
								pathName.includes("/settings")
									? "opacity-100"
									: "opacity-30 group-hover:opacity-100"
							)}
						/>
					)}
					<AnimatePresence>
						{collapse === false && (
							<motion.p
								initial={{ width: "240px", opacity: 0 }}
								animate={{ width: "auto", opacity: 1 }}
								exit={{ width: 0, opacity: 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className={cn(
									"tab-link-text",
									"transition-all duration-200 ease-in-out ",
									pathName.includes("/settings")
										? "text-white"
										: "text-zinc-500 group-hover:text-white"
								)}
							>
								&nbsp;&nbsp;&nbsp;&nbsp;Settings
							</motion.p>
						)}
					</AnimatePresence>
				</div>
			</Link>
		</motion.div>
	);
};

export default NavTabs;

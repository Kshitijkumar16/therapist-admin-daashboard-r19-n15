"use client";
import { icons } from "@/constants";
import { DashboardTabs } from "@/constants/dashboard-index";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { cn } from "@/lib/utils";
import { useLoadActiveWorkshops } from "@/mutations/layout/use-load-active-workshops";
import { NavTabsTitles } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Loader, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";

const NavTabs = () => {
	const { data: user } = useCurrent();

	const pathName = usePathname();

	const { collapse } = useCollapseSidebar();

	const [isCLicked, setIsClicked] = useState<boolean>(false);
	const [cLickedTitle, setClickedTitle] = useState<NavTabsTitles | null>(null);

	const [wsTabClicked, setWSTabClicked] = useState<boolean>(false);
	const [wsClickedId, setWSClickedId] = useState<string | null>(null);

	const [showChevron, setShowChevron] = useState<boolean>(false);
	const [showWorkshopTabs, setShowWorkshopTabs] = useState<boolean>(false);

	useEffect(() => {
		setIsClicked(false);
		setWSTabClicked(false);
		if (pathName.includes("/workshops")) {
			setShowWorkshopTabs(true);
		}
	}, [pathName]);

	// useEffect(() => {
	// 	if (collapse === true) {
	// 		setShowWorkshopTabs(false);
	// 		setShowChevron(false);
	// 	}
	// }, [collapse]);

	const { data: workshopsArr, isPending: workShopsPending } =
		useLoadActiveWorkshops();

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
				"flex flex-col bg-zinc-950 overflow-y-scroll hide-scrollbar py-[8px] w-full max-h-[680px]"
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

			{/* workshops */}
			<div
				onPointerEnter={() => {
					setShowChevron(true);
				}}
				onPointerLeave={() => {
					if (showWorkshopTabs === true) {
						return;
					} else {
						setShowChevron(false);
					}
				}}
				key={"Workshops"}
				className={cn(
					"flex justify-between items-center w-full rounded-full",
					"transition-all duration-200 ease-in-out",
					"pl-4 py-4"
				)}
			>
				<Link
					href={"/workshops"}
					onClick={() => {
						setIsClicked(true);
						setClickedTitle("Workshops");
					}}
					className={cn(
						"flex items-center group",
						pathName.startsWith("/workshops") && "cursor-default"
					)}
				>
					{isCLicked === true &&
					cLickedTitle === "Workshops" &&
					!pathName.startsWith("/workshops") ? (
						<Loader className='inline stroke-1 dc-icon animate-spin mr-1' />
					) : (
						<Image
							src={icons.work}
							alt=''
							className={cn(
								"object-cover object-center size-[24px] -translate-x-[1px]",
								"transition-all duration-200 ease-in-out",
								pathName.startsWith("/workshops")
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
									pathName.startsWith("/workshops")
										? "text-white"
										: "text-zinc-500 group-hover:text-white"
								)}
							>
								&nbsp;&nbsp;&nbsp;&nbsp;Workshops
							</motion.p>
						)}
					</AnimatePresence>
				</Link>
				<AnimatePresence>
					{showChevron === true && collapse === false && (
						<motion.div
							initial={{ scale: 0, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0, opacity: 0 }}
							transition={{ duration: 0.2, ease: "easeInOut" }}
							className='h-full flex justify-center items-center mr-3'
						>
							<button
								onClick={() => {
									setShowWorkshopTabs((prev) => (prev = !prev));
								}}
							>
								<ChevronDown
									className={cn(
										"hover:text-white text-zinc-500 size-[16px]",
										"transition-all duration-300 ease-in-out",
										showWorkshopTabs === true && "rotate-180"
									)}
								/>
							</button>
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			{/* workshop tabs */}
			<div className='overflow-hidden'>
				<AnimatePresence>
					{!workshopsArr &&
					showWorkshopTabs === true &&
					collapse === false &&
					workShopsPending === true ? (
						<motion.div
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
							className='overflow-hidden'
						>
							{Array(3)
								.fill(null)
								.map((_, index) => (
									<div
										key={index}
										className='flex ml-[26px] items-center'
									>
										<div className='h-[44px] -translate-y-[49%] w-[1px] bg-zinc-800' />
										<div className='h-[1px] w-[24px] bg-zinc-800 ml-3'></div>
										<Skeleton className='h-[16px] rounded-[4px] w-[100px] ml-3' />
										{/* <p className='b-text text-zinc-500 ml-3'>
											
										</p> */}
									</div>
								))}
							<div className='flex items-center ml-10 py-3'>
								<Skeleton className='h-[20px] w-[20px] rounded-[8px]' />
								<Skeleton className='ml-4 h-[16px] rounded-[4px] w-[100px]' />
							</div>
						</motion.div>
					) : workshopsArr?.total === 0 &&
					  workShopsPending === false &&
					  showWorkshopTabs === true &&
					  collapse === false ? (
						<motion.div
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
							className='overflow-hidden'
						>
							{/* workshop adder button */}
							<Link
								onClick={() => {
									setWSTabClicked(true);
									setWSClickedId("addbutton");
								}}
								href={"/workshops/create"}
								className='group/addw flex items-center ml-10 py-3'
							>
								{wsTabClicked === true && wsClickedId === "addbutton" ? (
									<Loader className='inline stroke-1 size-[20px] animate-spin text-zinc-600 group-hover/addw:text-white' />
								) : (
									<Plus className='group-hover/addw:text-white text-zinc-600 size-[20px] stroke-1 transition-colors duration-300 ease-in-out' />
								)}
								<p className='b-text text-zinc-600 ml-3 group-hover/addw:text-white transition-colors duration-300 ease-in-out whitespace-nowrap'>
									New workshop
								</p>
							</Link>
						</motion.div>
					) : (
						collapse === false &&
						workshopsArr &&
						showWorkshopTabs === true &&
						workshopsArr?.total > 0 &&
						workShopsPending === false && (
							<motion.div
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: "auto", opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className='overflow-hidden'
							>
								{workshopsArr.documents.map((workshoptab) => (
									<div key={workshoptab.$id}>
										<div className='flex ml-[26px] items-center'>
											<div className='h-[44px] -translate-y-[49%] min-w-[1px] bg-zinc-800' />

											{wsTabClicked === true &&
											wsClickedId === workshoptab.$id ? (
												<Loader className='inline stroke-1 dc-icon animate-spin ml-4' />
											) : (
												<div className='h-[1px] min-w-[24px] bg-zinc-800 ml-3'></div>
											)}
											<Link
												onClick={() => {
													if (!pathName.includes("/create")) {
														setWSTabClicked(true);
														setWSClickedId(workshoptab.$id);
													}
												}}
												href={`/workshops/${user?.$id}/${workshoptab.$id}`}
												className={cn(
													"w-full flex items-center ml-3",
													pathName.includes(workshoptab.$id) && "cursor-default"
												)}
											>
												<p
													className={cn(
														" transition-colors duration-300 ease-in-out b-text  whitespace-nowrap truncate max-w-[148px]",
														pathName.includes(workshoptab.$id)
															? "text-white"
															: "text-zinc-500 hover:text-white"
													)}
												>
													{workshoptab.workshop_nickname
														? workshoptab.workshop_nickname
														: workshoptab.workshop_name}
												</p>
											</Link>
										</div>
									</div>
								))}

								{/* workshop adder button */}
								<Link
									onClick={() => {
										if (!pathName.includes("/create")) {
											setWSTabClicked(true);
											setWSClickedId("addbutton");
										}
									}}
									href={"/workshops/create"}
									className='group/addw flex items-center ml-10 py-3'
								>
									{wsTabClicked === true && wsClickedId === "addbutton" ? (
										<Loader className='inline stroke-1 size-[20px] animate-spin mr-1 text-zinc-600 group-hover/addw:text-white' />
									) : (
										<Plus className='group-hover/addw:text-white text-zinc-600 size-[20px] stroke-1 transition-colors duration-300 ease-in-out' />
									)}
									<p className='b-text text-zinc-600 ml-3 group-hover/addw:text-white transition-colors duration-300 ease-in-out whitespace-nowrap'>
										New workshop
									</p>
								</Link>
							</motion.div>
						)
					)}
				</AnimatePresence>
			</div>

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
					pathName.startsWith("/settings") && "cursor-default"
				)}
			>
				<div className='flex items-center'>
					{isCLicked === true &&
					cLickedTitle === "Settings" &&
					!pathName.startsWith("/settings") ? (
						<Loader className='inline stroke-1 dc-icon animate-spin mr-1' />
					) : (
						<Image
							src={icons.settings}
							alt=''
							className={cn(
								"object-cover object-center size-[24px] -translate-x-[1px]",
								"transition-all duration-200 ease-in-out",
								pathName.startsWith("/settings")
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
									pathName.startsWith("/settings")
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

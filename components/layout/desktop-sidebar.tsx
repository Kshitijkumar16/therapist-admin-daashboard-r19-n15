"use client";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import NavTabs from "./nav-tabs";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronsLeft, Info } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { icons, images } from "@/constants";
import { Dhurjati } from "next/font/google";
import { usePathname } from "next/navigation";

const DesktopSidebar = () => {
	const { data: user } = useCurrent();

	const { collapse, toggleCollapse } = useCollapseSidebar();

	const pathName = usePathname();

	return (
		<div className='max-h-[calc(100svh-20px)] min-h-[calc(100svh-20px)] flex flex-col justify-between overflow-hidden pt-[24px] w-full max-w-[240px]'>
			<div>
				{/* logo */}
				<motion.div
					initial={{ width: 64, paddingLeft: 0 }}
					animate={{
						width: collapse === false ? 240 : 64,
						paddingLeft: 20,
					}}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className={cn(
						"flex items-center h-[60px] bg-zinc-950 rounded-[40px] overflow-hidden origin-left"
					)}
				>
					<div>
						<AnimatePresence>
							{collapse === true ? (
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.3, ease: "easeInOut" }}
									className='flex items-center overflow-hidden'
								>
									<p className='font-branch text-white text-[16px]'>Mt.</p>
								</motion.div>
							) : (
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.3, ease: "easeInOut" }}
									className='flex origin-left items-center overflow-hidden'
								>
									<div className='select-none border-[1px] border-white/70 h-[28px] w-[28px] rounded-full flex justify-center items-center origin-left'>
										<p className='text-white font-branch text-[12px]'>Mt</p>
									</div>
									<AnimatePresence>
										{collapse === false && (
											<motion.p
												initial={{ width: 0, opacity: 0 }}
												animate={{
													width: "auto",
													opacity: 1,
													transition: { delay: 0.3 },
												}}
												exit={{ width: 0, opacity: 0 }}
												transition={{ duration: 0.3, ease: "easeInOut" }}
												className='text-white font-branch text-[16px] tracking-wider whitespace-nowrap origin-left'
											>
												&nbsp;&nbsp;&nbsp;Modern Therapist&nbsp;
											</motion.p>
										)}
									</AnimatePresence>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</motion.div>

				{/* tabs */}
				<div className='max-h-[calc(100svh-40px-40px-96px)] mt-5'>
					<NavTabs />
				</div>
			</div>

			{/* bottom */}
			<div className=''>
				{/*  */}
				<div className='flex flex-col h-full justify-end items-center'>
					<div className='flex flex-col w-full px-5 py-5 bg-zinc-950 rounded-full'>
						<Link
							href={"/profile"}
							className={cn(
								"w-full group/profile",
								pathName.includes("/profile") ? "cursor-default" : ""
							)}
						>
							<div className='w-full flex'>
								<Image
									src={images.kshitij}
									alt=''
									className={cn(
										"h-[24px] w-[24px] rounded-full border group-hover/profile:border-white",
										"transition-colors duration-300 ease-in-out",
										pathName.includes("/profile")
											? "border-white"
											: "border-transparent"
									)}
								></Image>
								<AnimatePresence>
									{collapse === false && (
										<motion.div
											initial={{ width: 0, opacity: 0 }}
											animate={{ width: "auto", opacity: 1 }}
											exit={{ width: 0, opacity: 0 }}
											transition={{
												duration: 0.3,
												ease: "easeInOut",
											}}
											className='flex items-center gap-1'
										>
											<p
												className={cn(
													"b-text w-full truncate capitalize max-w-[152px]",
													"transition-colors duration-300 ease-in-out",
													pathName.includes("/profile")
														? "text-white"
														: "text-zinc-500"
												)}
											>
												&nbsp;&nbsp;&nbsp;&nbsp;{user?.name} Pantawane
											</p>
											<div>
												<Image
													src={icons.blueTick}
													alt='blue tick'
													className='size-[24px]'
												/>
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</div>
						</Link>
					</div>
				</div>

				{/*  */}
				<div className='flex justify-between items-center mt-4'>
					<button
						onClick={() => {
							toggleCollapse();
						}}
						className='flex w-[60px] justify-center items-center rounded-full'
					>
						<ChevronsLeft
							className={cn(
								"text-zinc-600 stroke-1 size-[28px] hover:text-white",
								collapse === true && "rotate-180",
								"transition-all duration-300 ease-in-out"
							)}
						/>
					</button>
					<AnimatePresence>
						{collapse === false && (
							<motion.div
								initial={{ width: 0, opacity: 0 }}
								animate={{ width: "auto", opacity: 1 }}
								exit={{ width: 0, opacity: 0 }}
								className='pr-5'
							>
								<Info className='text-zinc-600 size-[20px] stroke-1' />
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>
		</div>
	);
};

export default DesktopSidebar;

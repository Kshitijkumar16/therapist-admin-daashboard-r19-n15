"use client";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import NavTabs from "./nav-tabs";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
	ChevronsLeft,
	FileQuestion,
	Info,
	Laptop,
	LinkIcon,
	MessageCircleQuestionIcon,
	Package,
	ShieldQuestion,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { icons, images } from "@/constants";
import { Dhurjati } from "next/font/google";
import { usePathname } from "next/navigation";
import Tooltip from "../ui/tooltip";

const DesktopSidebar = () => {
	const { data: user } = useCurrent();

	const { collapse, toggleCollapse } = useCollapseSidebar();

	const pathName = usePathname();

	return (
		<div className='max-h-[calc(100svh-16px)] min-h-[calc(100svh-16px)] flex flex-col justify-between pt-[24px] w-full max-w-[240px] ml-2 '>
			<div className=''>
				{/* logo */}
				<motion.div
					initial={{ width: 56, paddingLeft: 16 }}
					animate={{
						width: collapse === false ? 240 : 56,
						paddingLeft: 16,
					}}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className={cn(
						"flex items-center h-[52px] bg-zinc-950 rounded-[40px] origin-left"
					)}
				>
					<div className='flex justify-center items-center'>
						<AnimatePresence>
							{collapse === true ? (
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.3, ease: "easeInOut" }}
									className='flex items-center justify-center '
								>
									<p className='font-branch text-white text-[16px]'>Mt.</p>
								</motion.div>
							) : (
								<motion.div
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.3, ease: "easeInOut" }}
									className='flex origin-left items-center'
								>
									<div className='select-none border-[1px] border-white/70 h-[24px] w-[24px] rounded-full flex justify-center items-center origin-left'>
										<p className='text-white font-branch text-[10px]'>Mt</p>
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
												className='text-white font-branch text-[16px] tracking-wider overflow-hidden whitespace-nowrap origin-left'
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
				<motion.div
					initial={{ width: 240 }}
					animate={{
						width: collapse === false ? 240 : 56,
						maxWidth: collapse === false ? 240 : 56,
					}}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className='mt-6'
				>
					<NavTabs />
				</motion.div>
			</div>

			{/* bottom */}
			<motion.div
				initial={{ width: 240 }}
				animate={{
					width: collapse === false ? 240 : 56,
					maxWidth: collapse === false ? 240 : 56,
				}}
				transition={{ duration: 0.3, ease: "easeInOut" }}
				className=''
			>
				{/* profile */}
				<div className='flex flex-col h-full items-center'>
					<div className='flex flex-col w-full bg-zinc-950 rounded-full pl-4'>
						<Link
							href={"/profile"}
							className={cn(
								"w-full group/profile py-4",
								pathName.includes("/profile") ? "cursor-default" : ""
							)}
						>
							<div className='w-full flex'>
								<Image
									src={images.kshitij}
									alt=''
									className={cn(
										"h-[24px] w-[24px] rounded-full border ",
										"transition-colors duration-300 ease-in-out",
										pathName.includes("/profile")
											? "border-white"
											: "border-transparent group-hover/profile:border-white"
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
														: "text-zinc-500 group-hover/profile:text-white"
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
				<div className='flex w-full items-center mt-4'>
					<button
						onClick={() => {
							toggleCollapse();
						}}
						className='flex w-[56px] focus:ring-transparent justify-center items-center rounded-full'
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
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className='pr-1 flex flex-grow justify-between w-full'
							>
								<div>
									<Tooltip message='Booking site'>
										<Link
											href={process.env.NEXT_PUBLIC_CLIENT_SIDE_URL!}
											target='_blank'
										>
											<Laptop className='text-zinc-700 hover:text-white size-[24px] stroke-1 transition-colors duration-300 ease-in-out' />
										</Link>
									</Tooltip>
								</div>
								<div className='flex justify-end'>
									<Tooltip message='Docs, support, more...'>
										<Link
											href={"/docs"}
											target='_blank'
											className='flex items-center gap-2 group/docs'
										>
											<Info className='text-zinc-600 stroke-1 group-hover/docs:text-white size-[20px] transition-colors duration-300 ease-in-out' />
										</Link>
									</Tooltip>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</motion.div>
		</div>
	);
};

export default DesktopSidebar;

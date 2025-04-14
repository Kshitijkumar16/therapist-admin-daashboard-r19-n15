"use client";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import NavTabs from "./nav-tabs";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronsLeft } from "lucide-react";

const DesktopSidebar = () => {
	const { data: user } = useCurrent();

	const { collapse, toggleCollapse } = useCollapseSidebar();

	return (
		<div className='max-h-[calc(100svh-40px)] min-h-[calc(100svh-40px)] flex flex-col overflow-hidden overflow-y-scroll hide-scrollbar pt-[24px] justify-start w-full'>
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
											&nbsp;&nbsp;&nbsp;&nbsp;Modern Therapist&nbsp;
										</motion.p>
									)}
								</AnimatePresence>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</motion.div>

			{/* tabs */}
			<div className='max-h-[calc(100svh-40px-40px-96px)] mt-[32px]'>
				<NavTabs />
			</div>

			<div className='flex flex-grow pb-[20px] flex-col h-full justify-end items-end bg-zinc-950 rounded-b-[24px]'>
				<button
					onClick={() => {
						toggleCollapse();
					}}
					className=''
				>
					<ChevronsLeft
						className={cn(
							"text-zinc-500 hover:text-white",
							collapse === true && "rotate-180",
							"transition-all duration-300 ease-in-out"
						)}
					/>
				</button>
			</div>
		</div>
	);
};

export default DesktopSidebar;

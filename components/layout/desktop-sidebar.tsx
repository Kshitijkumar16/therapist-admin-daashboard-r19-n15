"use client";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import NavTabs from "./nav-tabs";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const DesktopSidebar = () => {
	const { data: user } = useCurrent();

	const { collapse, toggleCollapse } = useCollapseSidebar();

	return (
		<div className='h-screen overflow-hidden pt-[24px] '>
			{/* logo */}
			<motion.div
				initial={{ width: 60, paddingLeft: 0 }}
				animate={{ width: collapse === false ? 260 : 72, paddingLeft: 20 }}
				transition={{ duration: 0.3, ease: "easeInOut" }}
				className={cn(
					"flex items-center h-[60px] bg-zinc-950 rounded-[40px] overflow-hidden origin-left"
				)}
			>
				<div className='flex origin-left items-center overflow-hidden'>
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
				</div>
			</motion.div>

			{/* tabs */}
			<div className='flex flex-col flex-grow max-h-[calc(100svh-40px-40px-96px)] mt-[32px]'>
				<NavTabs />
			</div>
		</div>
	);
};

export default DesktopSidebar;

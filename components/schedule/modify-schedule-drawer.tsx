"use client";
import { useModifyScheduleDrawer } from "@/hooks/schedule/use-modify-schedule-drawer";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const EXIT_DURATION = 300; // in milliseconds

const ModifyScheduleDrawer = ({ children }: { children: React.ReactNode }) => {
	const { drawer, setDrawer } = useModifyScheduleDrawer();

	const router = useRouter();

	useEffect(() => {
		setDrawer(true);
	}, []);

	const exit = () => {
		setDrawer(false);
		setTimeout(() => {
			router.back();
		}, EXIT_DURATION);
	};

	return (
		<div className=''>
			{/* overlay */}
			<AnimatePresence>
				{drawer === true && (
					<motion.div
						onClick={() => {
							exit();
						}}
						initial={{ opacity: 0 }}
						animate={{
							opacity: 1,
							transition: { duration: 0.2, ease: "easeInOut" },
						}}
						exit={{ opacity: 0 }}
						className='fixed z-[777] inset-0 h-full w-full bg-black/80'
					/>
				)}
			</AnimatePresence>

			{/* content */}
			<AnimatePresence>
				{drawer === true && (
					<motion.div
						initial={{ width: 0 }}
						animate={{
							width: "auto",
							transition: { duration: 0.3, ease: "easeInOut" },
						}}
						exit={{ width: 0 }}
						className={cn(
							"fixed origin-right z-[999] top-0 right-0 min-h-screen",
							"bg-black",
							"overflow-y-scroll hide-scrollbar",
							"rounded-l-[24px]",
							"border border-y-zinc-800 border-l-zinc-800 border-r-transparent"
						)}
					>
						<div>{children}</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default ModifyScheduleDrawer;

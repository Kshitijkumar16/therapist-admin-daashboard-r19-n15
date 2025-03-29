"use client";

import { useRestDaysModal } from "@/hooks/schedule/use-rest-days-modal";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const EXIT_DURATION = 300; // in milliseconds

const RestDaysModal = ({ children }: { children: React.ReactNode }) => {
	const { modal, setModal } = useRestDaysModal();

	const router = useRouter();

	useEffect(() => {
		setModal(true);
	}, []);

	const exit = () => {
		setModal(false);
		setTimeout(() => {
			router.back();
		}, EXIT_DURATION);
	};

	return (
		<div className=''>
			{/* overlay */}
			<AnimatePresence>
				{modal === true && (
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
						className='fixed z-40 inset-0 h-full w-full bg-black/80'
					/>
				)}
			</AnimatePresence>

			{/* content */}
			<AnimatePresence>
				{modal === true && (
					<motion.div
						initial={{ width: 0 }}
						animate={{
							width: "auto",
							transition: { duration: 0.3, ease: "easeInOut" },
						}}
						exit={{ width: 0 }}
						className={cn(
							"fixed origin-right z-50 top-0 right-0 min-h-screen",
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

export default RestDaysModal;

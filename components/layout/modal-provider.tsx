"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface ModalProps {
	show: boolean;
	children: React.ReactNode;
}

const ModalProvider = ({ show, children }: ModalProps) => {
	const [showModal, setShowModal] = useState<boolean>(show);

	const exit = () => {
		setShowModal(false);
	};

	return (
		<div className=''>
			{/* overlay */}
			<AnimatePresence>
				{showModal === true && (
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
				{showModal === true && (
					<motion.div
						initial={{ width: 0 }}
						animate={{
							width: "auto",
							transition: { duration: 0.3, ease: "easeInOut" },
						}}
						exit={{ width: 0 }}
						className={cn(
							"fixed origin-center z-[999] top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 min-h-screen",
							"bg-zinc-950",
							"overflow-y-scroll hide-scrollbar rounded-[24px]"
						)}
					>
						{children}
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default ModalProvider;

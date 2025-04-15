"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface TooltipProps {
	children: React.ReactNode;
	message: string;
}

const Tooltip = ({ children, message }: TooltipProps) => {
	const [showTip, setShowTip] = useState<boolean>(false);

	return (
		<div className='relative'>
			<div
				onPointerEnter={() => {
					setShowTip(true);
				}}
				onPointerLeave={() => {
					setShowTip(false);
				}}
				className=''
			>
				{children}
			</div>

			<AnimatePresence>
				{showTip === true && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{
							opacity: 1,
							transition: {
								duration: 0.3,
								ease: "easeInOut",
								delay: 0.1,
							},
						}}
						exit={{
							opacity: 0,
							transition: {
								duration: 0.2,
							},
						}}
						className='absolute z-50 -top-[44px] left-1/2 -translate-x-1/2'
					>
						<p className='text-[12px] font-mona tracking-wide text-zinc-400 border border-zinc-800 px-2 py-1.5 rounded-[8px] bg-zinc-950 whitespace-nowrap'>
							{message}
						</p>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Tooltip;

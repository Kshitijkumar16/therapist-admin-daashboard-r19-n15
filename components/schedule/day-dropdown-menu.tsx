"use client";
import { useIdClicked } from "@/hooks/schedule/use-cell-clicked";
import { cn, getDropdownDate } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Circle, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";

interface Props {
	date: string;
	dayLive: { value: boolean | undefined };
	schLength: number;
	href: string;
}

const DROPDOWN_HEIGHT = 100;

const DayDropdownMenu = ({ date, dayLive, schLength, href }: Props) => {
	const [show, setShow] = useState<boolean>(false);
	const [position, setPosition] = useState<"top" | "bottom">("bottom");

	const { setIdClicked } = useIdClicked();

	const menuRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	// Function to determine dropdown position
	const calculatePosition = () => {
		if (!buttonRef.current) return;

		const buttonRect = buttonRef.current.getBoundingClientRect();
		const viewportHeight = window.innerHeight;
		const spaceBelow = viewportHeight - buttonRect.bottom;
		const requiredSpace = DROPDOWN_HEIGHT;

		if (spaceBelow < requiredSpace && buttonRect.top > requiredSpace) {
			setPosition("top");
		} else {
			setPosition("bottom");
		}
	};

	// Calculate position when showing dropdown
	useEffect(() => {
		if (show) {
			calculatePosition();
			window.addEventListener("resize", calculatePosition);
		}

		return () => {
			window.removeEventListener("resize", calculatePosition);
		};
	}, [show]);

	// handle outside click
	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (
				menuRef.current &&
				!menuRef.current.contains(event.target as Node) &&
				buttonRef.current &&
				!buttonRef.current.contains(event.target as Node)
			) {
				setShow(false);
				setIdClicked(null);
			}
		};

		if (show) {
			document.addEventListener("mousedown", handleOutsideClick);
		}

		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
		};
	}, [show]);

	return (
		<div
			className='relative'
			ref={containerRef}
		>
			<button
				ref={buttonRef}
				onClick={() => {
					if (show === false) {
						setShow(true);
						setIdClicked(date);
					} else if (show === true) {
						setShow(false);
						setIdClicked(null);
					}
				}}
				className=''
			>
				<MoreHorizontal className='hover:text-white transition-colors duration-300 ease-in-out text-zinc-600 stroke-1' />
			</button>

			<AnimatePresence>
				{show && (
					<motion.div
						id='menu'
						ref={menuRef}
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.9, opacity: 0 }}
						transition={{ duration: 0.3, ease: "easeInOut" }}
						className={cn(
							"border rounded-[8px] border-zinc-700 absolute",
							position === "top" ? "bottom-full" : "top-full ",
							"left-0 w-[200px] bg-zinc-950 z-[777]"
						)}
					>
						{/* heading */}
						<div className='text-white b-text capitalize py-2.5 px-3'>
							<p className='font-mona text-[16px] tracking-wide font-normal text-white'>
								{getDropdownDate(date)}
							</p>
						</div>
						{/* seperator */}
						<div className='bg-zinc-700 h-[1px] w-full' />
						{/* content */}
						<div className='py-1'>
							{dayLive.value === true && (
								<button
									onClick={() => {}}
									className='hover:bg-zinc-800/50 w-full py-1.5 px-3'
								>
									<div className='flex items-center gap-2'>
										<Circle className='size-[16px] translate-y-[1px] text-zinc-600' />
										<p className='b-text text-white'>Pause </p>
									</div>
								</button>
							)}
							{dayLive.value === false && (
								<button
									onClick={() => {}}
									className='hover:bg-zinc-800/50 w-full py-1.5 px-3'
								>
									<div className='flex items-center gap-2'>
										<Circle className='size-[16px] translate-y-[1px] text-green-700' />
										<p className='b-text text-white'>Make live</p>
									</div>
								</button>
							)}
							{schLength > 0 && (
								<button
									onClick={() => {}}
									className='hover:bg-zinc-800/50 w-full py-1.5 px-3'
								>
									<div className='flex items-center gap-2'>
										<Circle className='size-[16px] translate-y-[1px] text-zinc-500' />
										<p className='b-text text-white'>Delete</p>
									</div>
								</button>
							)}
							<div className='w-full flex'>
								<Link
									href={href}
									prefetch
									className='hover:bg-zinc-800/50 w-full py-1.5 px-3'
								>
									<div className='flex items-center gap-2'>
										<Circle className='size-[16px] translate-y-[1px] text-zinc-600' />
										<p className='b-text text-white'>See in detail</p>
									</div>
								</Link>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default DayDropdownMenu;

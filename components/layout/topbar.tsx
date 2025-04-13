"use client";
import { images } from "@/constants";
import { getDateString, getTimeString } from "@/lib/utils";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

interface TopbarProps {
	data: { name: string };
}

const Topbar = ({ data }: TopbarProps) => {
	const pathName = usePathname();

	const [isHidden, setIsHidden] = useState(false);
	const lastYRef = useRef(0);
	const { scrollY } = useScroll();

	useMotionValueEvent(scrollY, "change", (y) => {
		const difference = y - lastYRef.current;
		if (Math.abs(difference) > 50) {
			setIsHidden(difference > 0);

			lastYRef.current = y;
		}
	});

	const [timeString, setTimeString] = useState("");
	const [dateString, setDateString] = useState("");

	useEffect(() => {
		const interval = setInterval(() => {
			const currentDate = new Date();
			setTimeString(getTimeString(currentDate));
			setDateString(getDateString(currentDate));
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return (
		<motion.div
			animate={isHidden ? "hidden" : "visible"}
			transition={{ duration: 0.2 }}
			variants={{ hidden: { y: "-100%" }, visible: { y: "0%" } }}
			className='h-[60px] top-[24px] left-0 pl-[20px] pr-[52px]'
		>
			<div className='h-[60px] bg-zinc-950 rounded-full flex justify-between items-center pl-[12px] pr-[12px] fixed top-[24px] left-0 w-full'>
				{/* left */}
				<div className='w-full'>
					<div className='flex items-center gap-[20px]'>
						<div className=''>
							<Image
								src={images.kshitij}
								alt=''
								className='h-[40px] w-[40px] object-cover object-center rounded-full'
							/>
						</div>
						<div className=''>
							<div className='flex items-center'>
								<p className='text-white text-[16px] font-mona tracking-wide capitalize -translate-y-[1px]'>
									Hi, {data.name}!
									<span className='opacity-90 text-[20px]'>&nbsp;&nbsp;👋🏻</span>
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* right  */}
				<div className='flex items-center gap-8'>
					<div className='flex gap-8'>
						<p className='b-text text-zinc-500 whitespace-nowrap'>
							{timeString}
						</p>
						<p className='b-text text-zinc-500 whitespace-nowrap capitalize'>
							{dateString}.
						</p>
					</div>

					<Link
						href={"/"}
						className='border border-zinc-800 hover:border-zinc-300 h-[44px] flex justify-center items-center w-[112px] rounded-full transition-colors duration-200 ease-in-out'
					>
						<p className='leading-none text-white font-mona text-[16px]'>
							Support
						</p>
					</Link>
				</div>
			</div>
		</motion.div>
	);
};

export default Topbar;

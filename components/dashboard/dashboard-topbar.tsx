"use client";
import { images } from "@/constants";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { getDateString, getTimeString } from "@/lib/utils";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

interface Props {
	name: string;
}

const DashboardTopbar = ({ name }: Props) => {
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

	const { collapse, toggleCollapse } = useCollapseSidebar();

	return (
		<motion.div
			animate={isHidden ? "hidden" : "visible"}
			transition={{ duration: 0.2 }}
			variants={{ hidden: { y: "-136%" }, visible: { y: "0%" } }}
			className='fixed top-[24px] left-0 w-full h-[60px] pl-[20px] pr-[52px] flex items-center justify-end z-[999]'
		>
			<motion.div
				initial={{ width: 284, paddingLeft: 20 }}
				animate={{ width: collapse === false ? 284 : 48, paddingLeft: 20 }}
				transition={{ duration: 0.3, ease: "easeInOut" }}
				className=''
			></motion.div>

			<div className='bg-zinc-950 flex items-center flex-grow h-full rounded-full pr-3 pl-4 w-full ml-[40px]'>
				{/* left */}
				<div className='w-full'>
					<div className='flex items-center gap-[20px]'>
						<div className=''>
							<Image
								src={images.kshitij}
								alt=''
								className='h-[32px] w-[32px] object-cover object-center rounded-full'
							/>
						</div>
						<div className=''>
							<div className='flex items-center'>
								<p className='b-text text-white'>
									Hi, {name}!{" "}
									<span className='text-white/90 text-[20px]'>👋🏻</span>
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

export default DashboardTopbar;

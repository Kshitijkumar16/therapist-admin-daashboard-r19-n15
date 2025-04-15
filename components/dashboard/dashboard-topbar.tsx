"use client";
import { icons, images } from "@/constants";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { cn, getDateString, getTimeString } from "@/lib/utils";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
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

	const { data: user } = useCurrent();

	return (
		<motion.div
			animate={isHidden ? "hidden" : "visible"}
			transition={{ duration: 0.2 }}
			variants={{ hidden: { y: "-136%" }, visible: { y: "0%" } }}
			className='fixed top-0 left-0 w-full h-[84px] pl-[20px] pr-[52px] flex items-start justify-end z-[888]'
		>
			<motion.div
				initial={{ width: 284, paddingLeft: 20 }}
				animate={{ width: collapse === false ? 284 : 48, paddingLeft: 20 }}
				transition={{ duration: 0.3, ease: "easeInOut" }}
				className=''
			></motion.div>

			<div className='flex items-center h-[60px] w-full ml-[40px] mt-[20px] backdrop-filter backdrop-blur-md'>
				<div className='h-[52px] w-full flex justify-between items-center'>
					<div className='flex h-full gap-[24px]'>
						<div className='bg-zinc-950 flex justify-center items-center rounded-full h-full aspect-square'>
							<Image
								src={icons.home}
								alt=''
								className='text-white size-[28px]'
							/>
						</div>
						<div className='flex justify-center items-center bg-zinc-950 h-full gap-4 px-8 rounded-full'>
							<p className='b-text text-white rounded-full'>Home</p>
						</div>
					</div>

					<div className='h-full flex items-center gap-[24px]'>
						<div className='bg-zinc-950 px-7 flex justify-center items-center h-full rounded-full'>
							<p className='b-text text-white whitespace-nowrap'>
								{timeString}
							</p>
						</div>
						<div className=''>
							<Link href={"/profile"}>
								<Image
									src={images.kshitij}
									alt=''
									className={cn(
										"h-[44px] w-[44px] object-cover object-center rounded-full border-2 border-transparent hover:border-white",
										"transition-colors duration-300 ease-in-out"
									)}
								/>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default DashboardTopbar;

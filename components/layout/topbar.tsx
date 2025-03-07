"use client";
import { images } from "@/constants";
import { getDateString, getTimeString } from "@/lib/utils";
import { Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

interface TopbarProps {
	data: { name: string };
}

const Topbar = ({ data }: TopbarProps) => {
	const pathName = usePathname();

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
		<div className='min-h-[88px] h-[88px] border-b border-b-zinc-800 flex justify-between items-center pl-[32px] pr-[52px]'>
			{/* left */}
			<div className='w-full'>
				<div className='flex items-center gap-[20px]'>
					<div className=''>
						<Image
							src={images.kshitij}
							alt=''
							className='h-[44px] w-[44px] object-cover object-center rounded-full'
						/>
					</div>
					<div className=''>
						<div className='flex items-center'>
							<p className='text-white b-text capitalize'>Hi, {data.name}!</p>
						</div>
						<p className=' b-text text-zinc-500'>
							Welcome back to Modern Therapist{" "}
							<span className='text-white/50'>👋🏻</span>
						</p>
					</div>
				</div>
			</div>

			{/* right  */}
			<div className='flex items-center gap-10'>
				<div className='flex flex-col justify-end items-end'>
					<p className='b-text text-white whitespace-nowrap'>{timeString}</p>
					<p className='b-text text-white/40 whitespace-nowrap capitalize'>
						{dateString}
					</p>
				</div>

				<Link
					href={"/"}
					className='border border-zinc-800 hover:border-zinc-300 bg-black h-[44px] flex justify-center items-center w-[112px] rounded-[8px] transition-colors duration-200 ease-in-out'
				>
					<p className='leading-none text-white font-mona font-medium text-[16px]'>
						Support
					</p>
				</Link>
				<Link
					href={"/"}
					className=''
				>
					<Info className='text-white' />
				</Link>
			</div>
		</div>
	);
};

export default Topbar;

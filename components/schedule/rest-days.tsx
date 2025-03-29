"use client";

import { Skeleton } from "../ui/skeleton";
import { cn, getLongDayFromShort } from "@/lib/utils";
import { ScheduleWeek } from "@/constants/dashboard-index";
import { ShortDayType } from "@/types";
import Link from "next/link";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import { ArrowUpDown, Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useGetOnlyOffdays } from "@/mutations/schedule-feature/use-getOnlyOffDays";
import { motion, AnimatePresence } from "framer-motion";

const RestDays = () => {
	const { data: offDaysData, isPending } = useGetOnlyOffdays();

	const { data: user, isPending: userLoading } = useCurrent();

	const [isClicked, setIsClicked] = useState(false);

	const pathName = usePathname();

	useEffect(() => {
		setIsClicked(false);
	}, [pathName]);

	const isDayOff = (day: ShortDayType) => {
		if (
			!offDaysData ||
			!offDaysData.documents ||
			!Array.isArray(offDaysData.documents)
		) {
			return false;
		}

		return offDaysData.documents.some(
			(offDay) => offDay.day.toLowerCase() === String(day.toLowerCase())
		);
	};

	return (
		<div className='w-full'>
			<div className='flex justify-between'>
				<div className=''>
					{/* <p className='b-text text-white'>Your current week structure.</p> */}
					<p className='s-text'>
						Make sure to delete any upcoming schedule before changing this.
					</p>
				</div>
				<div className=''>
					{userLoading === true ? (
						<Skeleton className='rounded-[8px] h-[40px] w-[136px]' />
					) : (
						<Link
							href={`/schedule/rest-days/${user?.$id}`}
							onClick={() => setIsClicked(true)}
							className={cn("flex group/link")}
						>
							<div
								className={cn(
									"flex gap-3",
									"py-2 px-4 rounded-[8px] b-text border",
									"transition-colors duration-300 ease-in-out",
									"border-white bg-black group-hover/link:bg-white"
								)}
							>
								<p
									className={cn(
										"text-white group-hover/link:text-black",
										"transition-colors duration-300 ease-in-out"
									)}
								>
									Edit rest days
								</p>
								<AnimatePresence>
									{isClicked === true && (
										<motion.div
											initial={{ scale: 0 }}
											animate={{ scale: 1 }}
											exit={{ scale: 0 }}
											transition={{ duration: 0.3, ease: "easeInOut" }}
										>
											<Loader
												className={cn(
													"inline stroke-1 size-[20px] animate-spin stroke-white group-hover/link:stroke-black"
												)}
											/>
										</motion.div>
									)}
								</AnimatePresence>
							</div>
						</Link>
					)}
				</div>
			</div>

			{/*  */}
			<div className='flex items-center gap-10 mt-4'>
				<div className='flex items-center gap-3'>
					<div className='rounded-xl h-2 bg-yellow-500 aspect-square' />
					<p className='b-text text-zinc-400'>Work days</p>
				</div>
				<div className='flex items-center gap-3'>
					<div className='rounded-xl h-2 bg-green-500 aspect-square' />
					<p className='b-text text-zinc-400'>Rest days</p>
				</div>
			</div>

			<div className='w-full flex items-center justify-between mt-4'>
				<div className='flex items-center gap-2'>
					{isPending
						? Array(7)
								.fill(null)
								.map((_, index) => (
									<div
										key={index}
										className='px-4 py-2.5 rounded-[8px] flex justify-center sub-container items-center '
									>
										<Skeleton className='w-[36px] h-[16px] rounded-[8px]' />
									</div>
								))
						: ScheduleWeek.map((day, index) => (
								<div
									key={day + index}
									className={cn(
										"flex border border-zinc-800 py-1.5  px-4 rounded-[8px]",
										isDayOff(day) ? "text-green-500 " : "text-yellow-500 "
									)}
								>
									<p className={cn("capitalize b-text")}>
										{getLongDayFromShort(day)}
									</p>
								</div>
						  ))}
				</div>
			</div>
		</div>
	);
};

export default RestDays;

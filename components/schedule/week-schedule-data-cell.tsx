"use client";

import { ScheduleArrayType, WorkDayType } from "@/types";
import { Skeleton } from "../ui/skeleton";
import { cn } from "@/lib/utils";
import CustomLink from "../ui/custom-link";
import { Models } from "node-appwrite";
import { motion, AnimatePresence } from "framer-motion";
import { GhostIcon, MoreHorizontal } from "lucide-react";
import { useGetSingleDaySchedule } from "@/mutations/schedule-feature/use-getSingleDaySch";

import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface CellProps {
	isPending: boolean;
	userPending: boolean;
	schedule: ScheduleArrayType | undefined;
	date: WorkDayType;
	user: Models.User<Models.Preferences> | null | undefined;
}

const WeekScheduleDataCell = ({
	userPending,
	isPending,
	schedule,
	date,
	user,
}: CellProps) => {
	const router = useRouter();

	const drawerType =
		schedule?.slots.length! > 0
			? "modify"
			: schedule?.slots.length === 0 && "create";

	useEffect(() => {
		if (typeof window !== "undefined") {
			router.prefetch(
				`/schedule/create-modify/${user?.$id}/${date.appWriteDate}?type=${drawerType}`
			);
		}
	}, []);

	return (
		<div
			className={cn(
				"flex justify-between gap-8 min-h-[100px] px-7 py-6",
				date.day !== "monday" && "border-t border-t-zinc-800"
			)}
		>
			<div className='min-w-[172px]'>
				{/* status */}
				<div className='flex items-center gap-2'>
					{isPending === true ? (
						<Skeleton className='h-2 rounded-full aspect-square' />
					) : (
						<div
							className={cn(
								"h-2 rounded-full aspect-square",
								schedule?.dayLive === undefined
									? "bg-zinc-700"
									: schedule?.dayLive !== undefined &&
									  schedule.dayLive === false
									? "bg-yellow-500"
									: schedule?.dayLive !== undefined &&
									  schedule.dayLive === true &&
									  "bg-red-600 animate-pulse"
							)}
						/>
					)}

					{isPending === true ? (
						<Skeleton className='w-[60px] h-[16px] rounded-[8px]' />
					) : (
						<div>
							{schedule?.dayLive === undefined ? (
								<p className='b-text text-zinc-500'>No data</p>
							) : schedule?.dayLive !== undefined &&
							  schedule.dayLive === false ? (
								<p className='b-text text-white'>Paused</p>
							) : (
								schedule?.dayLive !== undefined &&
								schedule.dayLive === true && (
									<p className='b-text text-white'>Live</p>
								)
							)}
						</div>
					)}
				</div>

				{/* date */}
				<div className={cn("my-5 mb-10 flex items-end gap-3")}>
					<p className={cn("font-mona text-[52px] leading-none text-white")}>
						{date.dayNumber}
					</p>
					<div className=''>
						<p className='b-text text-white capitalize w-[44px]'>{date.day}</p>
						<p className='s-text capitalize'>{date.month}</p>
					</div>
				</div>

				<div className='flex'>
					{userPending === true ||
					isPending === true ||
					schedule === undefined ? (
						<Skeleton className='h-[42px] w-[182px] rounded-[8px] mb-3' />
					) : schedule !== undefined && schedule?.slots.length === 0 ? (
						<CustomLink
							href={`/schedule/create-modify/${user?.$id}/${schedule.date}`}
							scheduleDrawerType='create'
						>
							<p className='text-white b-text whitespace-nowrap'>
								Create schedule
							</p>
						</CustomLink>
					) : (
						schedule !== undefined &&
						schedule?.slots.length > 0 && (
							<div className={cn("")}>
								<CustomLink
									href={`/schedule/create-modify/${user?.$id}/${schedule.date}`}
									scheduleDrawerType='modify'
								>
									<p className='text-white b-text whitespace-nowrap'>
										Modify schedule
									</p>
								</CustomLink>
							</div>
						)
					)}
				</div>
			</div>

			{/* schedule entire data */}
			<AnimatePresence>
				<motion.div
					initial={{ height: 0 }}
					animate={{ height: "auto" }}
					exit={{ height: 0 }}
					className='w-full max-w-[800px]'
				>
					{isPending === true || schedule === undefined ? (
						Array(3)
							.fill(null)
							.map((_, index) => (
								<div
									key={index}
									className='flex justify-between'
								>
									{/* todo: create skeleton after making the data filled version */}
								</div>
							))
					) : (
						<div className='flex flex-col justify-cneter items-center h-full'>
							<div className='flex justify-center items-center h-full -translate-y-3 -translate-x-10'>
								{isPending === false && schedule?.slots.length === 0 ? (
									<div className=''>
										<p className='s-text'>
											It's all empty in here{" "}
											<GhostIcon className='inline stroke-1' />
										</p>
									</div>
								) : (
									isPending === false &&
									schedule?.slots.map((slot, index) => (
										<div
											key={slot.$id}
											className=''
										>
											<div className='w-[100px] flex justify-end'>
												<MoreHorizontal className='text-white' />
											</div>
										</div>
									))
								)}
							</div>
						</div>
					)}
				</motion.div>
			</AnimatePresence>
		</div>
	);
};

export default WeekScheduleDataCell;

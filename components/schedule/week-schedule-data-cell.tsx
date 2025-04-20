"use client";

import { ScheduleArrayType, WorkDayType } from "@/types";
import { Skeleton } from "../ui/skeleton";
import { cn, getLongDayName, getLongMonthName } from "@/lib/utils";
import CustomLink from "../ui/custom-link";
import { Models } from "node-appwrite";
import { motion, AnimatePresence } from "framer-motion";
import { Circle, GhostIcon, MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DayDropdownMenu from "./day-dropdown-menu";
import { useIdClicked } from "@/hooks/schedule/use-cell-clicked";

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

	const isToday: boolean =
		Number(date.dayNumber) === new Date().getDate() &&
		date.day === getLongDayName(new Date().getDay());

	const isPast: boolean =
		Number(date.dayNumber) < new Date().getDate() &&
		date.month === getLongMonthName(new Date().getMonth());

	return (
		<div
			className={cn(
				"flex justify-between pl-7 gap-7 py-6",
				"transition-opacity duration-300 ease-in-out",
				isToday && "bg-zinc-950/60"
			)}
		>
			{/* left hand box */}
			<div className='min-w-[232px] flex flex-col justify-between pb-4'>
				{/* status & date */}
				<div>
					{/* status */}
					<div className='flex items-center gap-2'>
						{isPending === true ? (
							<Skeleton className='h-2 rounded-full aspect-square' />
						) : (
							<div
								className={cn(
									"h-2 rounded-full aspect-square",
									isPast === true
										? "bg-zinc-800"
										: schedule?.dayLive.value === undefined
										? "bg-zinc-700"
										: schedule.dayLive.value === false
										? "bg-yellow-500"
										: schedule.dayLive.value === true &&
										  "bg-red-600 animate-pulse"
								)}
							/>
						)}

						{isPending === true ? (
							<Skeleton className='w-[60px] h-[16px] rounded-[8px]' />
						) : (
							<div>
								{isPast === true ? (
									<p className='b-text text-zinc-600'>Past day</p>
								) : schedule?.dayLive.value === undefined ? (
									<p className='s-text'>No data</p>
								) : schedule.dayLive.value === false ? (
									<p className='b-text text-white'>Paused</p>
								) : (
									schedule.dayLive.value === true && (
										<p className='b-text text-white'>Live</p>
									)
								)}
							</div>
						)}
					</div>

					{/* date */}
					<div className={cn("my-5 mb-10 flex items-end gap-3")}>
						<p
							className={cn(
								"font-mona text-[52px] leading-none ",
								isPast ? "text-zinc-800" : "text-white"
							)}
						>
							{date.dayNumber}
						</p>
						<div className=''>
							<p
								className={cn(
									"b-text text-white capitalize w-[44px]",
									isPast ? "text-zinc-600" : "text-white"
								)}
							>
								{date.day}
							</p>
							<p
								className={cn(
									isPast
										? "b-text text-zinc-700 capitalize"
										: "s-text capitalize"
								)}
							>
								{date.month}
							</p>
						</div>
					</div>
				</div>

				{/* schedule button */}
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
								<div className='flex items-center gap-5'>
									<CustomLink
										href={`/schedule/create-modify/${user?.$id}/${schedule.date}`}
										scheduleDrawerType='modify'
									>
										<p className='text-white b-text whitespace-nowrap'>
											Modify schedule
										</p>
									</CustomLink>
									<DayDropdownMenu
										date={schedule.date}
										dayLive={schedule.dayLive}
										schLength={schedule.slots.length}
										href={`/schedule/create-modify/${user?.$id}/${schedule.date}?type=modify`}
									/>
								</div>
							</div>
						)
					)}
				</div>
			</div>

			{/* schedule entire data */}
			<div className='min-w-[800px]'>
				<AnimatePresence>
					<motion.div
						initial={{ height: 0 }}
						animate={{ height: "auto" }}
						exit={{ height: 0 }}
						className='flex min-w-full min-h-[228px]'
					>
						{isPending === true || schedule === undefined ? (
							// skeleton
							<div className='min-w-full'>
								<motion.div
									initial={{ height: 0, opacity: 0 }}
									animate={{ height: "auto", opacity: 1 }}
									exit={{ height: 0, opacity: 0 }}
									transition={{ duration: 0.3 }}
									key={"skeleton"}
									className='w-full'
								>
									{Array(4)
										.fill(null)
										.map((_, index) => (
											<div
												key={index}
												className='flex justify-between gap-7 last:border-b-transparent border-b border-b-zinc-900 py-5 min-w-[800px] overflow-hidden'
											>
												<div className='flex gap-7'>
													<div className='min-w-[280px] flex items-center justify-start gap-2'>
														<Skeleton className='rounded-[4px] h-[20px] w-[100px]' />
														<Skeleton className='rounded-[4px] h-[4px] w-[10px]' />
														<Skeleton className='rounded-[4px] h-[20px] w-[100px]' />
													</div>
													<div className='min-w-[160px] flex items-center justify-start'>
														<Skeleton className='rounded-full h-[20px] w-[80px]' />
													</div>
													<div className='min-w-[200px] flex items-center justify-start'>
														<Skeleton className=' rounded-full aspect-square w-[32px]' />
														<Skeleton className=' rounded-[4px] w-[100px] h-[20px] ml-3' />
													</div>
												</div>
												<div className='w-[80px] flex justify-center'>
													<MoreHorizontal className='text-zinc-900 select-none' />
												</div>
											</div>
										))}
								</motion.div>
							</div>
						) : isPending === false && schedule?.slots.length === 0 ? (
							// empty state
							<motion.div
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: "auto", opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={{ duration: 0.3 }}
								key={"empty"}
								className='flex justify-center items-center w-full h-full min-h-[172px]'
							>
								<p className={cn(isPast ? "b-text text-zinc-700" : "s-text")}>
									It's all empty in here{" "}
									<GhostIcon className={cn("inline", isPast && "stroke-1")} />
								</p>
							</motion.div>
						) : (
							// content
							isPending === false &&
							schedule.slots.length > 0 && (
								<motion.div
									initial={{ height: 0, opacity: 0 }}
									animate={{ height: "auto", opacity: 1 }}
									exit={{ height: 0, opacity: 0 }}
									transition={{ duration: 0.3 }}
									key={"content"}
									className='min-w-full'
								>
									{schedule?.slots.map((slot) => (
										<div
											key={slot.$id}
											className='min-w-full border-b border-b-zinc-900 py-5 last:border-b-transparent'
										>
											<motion.div
												initial={{ height: 0, opacity: 0 }}
												animate={{ height: "auto", opacity: 1 }}
												exit={{ height: 0, opacity: 0 }}
												transition={{ duration: 0.3 }}
												key={"content"}
												className=''
											>
												<AnimatePresence>
													<motion.div
														initial={{ height: 0, opacity: 0 }}
														animate={{ height: "auto", opacity: 1 }}
														exit={{ height: 0, opacity: 0 }}
														transition={{ duration: 0.3, ease: "easeInOut" }}
													>
														<div className='flex min-w-full justify-between gap-7'>
															<div className='flex gap-7'>
																<div className='min-w-[308px] flex items-center justify-start gap-4'>
																	<p className='text-white font-mona text-[16px] lowercase font-light tracking-wider border border-zinc-800 rounded-[8px] px-4 py-1.5 whitespace-nowrap text-center w-[112px] bg-zinc-950/50'>
																		{slot.slot_start_time}
																	</p>
																	<div className='rounded-full bg-white h-[1px] w-[8px]' />
																	<p className='text-white font-mona text-[16px] lowercase font-light tracking-wider border border-zinc-800 rounded-[8px] px-4 py-1.5 whitespace-nowrap text-center w-[112px] bg-zinc-950/50'>
																		{slot.slot_end_time}
																	</p>
																</div>
																<div className='min-w-[140px] flex items-center justify-start'>
																	<div
																		className={cn(
																			"flex justify-center items-center w-[92px] py-0.5 rounded-full border",
																			slot.slotLive !== true
																				? "border-yellow-500"
																				: slot.slot_status === "booked"
																				? "border-sky-500 bg-yellow-950/25"
																				: slot.slot_status === "available" &&
																				  "border-green-800 bg-green-950/25"
																		)}
																	>
																		<p
																			className={cn(
																				"b-text rounded-full",
																				slot.slotLive !== true
																					? "text-yellow-500"
																					: slot.slot_status === "booked"
																					? "text-sky-500"
																					: slot.slot_status === "available" &&
																					  "text-green-800"
																			)}
																		>
																			{slot.slotLive !== true
																				? "paused"
																				: slot.slot_status === "booked"
																				? "booked"
																				: slot.slot_status === "available" &&
																				  "free"}
																		</p>
																	</div>
																</div>
																<div className='min-w-[200px] flex items-center justify-start'>
																	{slot.slot_status === "available" && (
																		<div className='flex justify-center items-center gap-3'>
																			<Circle className='text-zinc-800 size-[20px] inline' />
																			<p className='b-text text-zinc-700'>
																				Slot not booked.
																			</p>
																		</div>
																	)}
																</div>
															</div>
															<div className='min-w-[80px] flex justify-start'>
																<button className='flex justify-center items-center'>
																	<MoreHorizontal className='text-zinc-600 select-none' />
																</button>
															</div>
														</div>
													</motion.div>
												</AnimatePresence>
											</motion.div>
										</div>
									))}
								</motion.div>
							)
						)}
					</motion.div>
				</AnimatePresence>
			</div>
		</div>
	);
};

export default WeekScheduleDataCell;

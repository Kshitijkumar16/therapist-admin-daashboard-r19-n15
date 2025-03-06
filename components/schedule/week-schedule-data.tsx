"use client";
import { cn } from "@/lib/utils";
import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import { ScheduleType, WorkDayType } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "../ui/skeleton";
import { GhostIcon, MoreHorizontal, Plus } from "lucide-react";
import Link from "next/link";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";

interface WeekScheduleDataProps {
	workDaysArr: WorkDayType[];
	workDates: string[];
}

const WeekScheduleData = ({
	workDaysArr,
	workDates,
}: WeekScheduleDataProps) => {
	const { data, isPending } = useGetSchedule({
		workDates,
	});

	const { data: user, isPending: userPending } = useCurrent();

	return (
		<div className='border border-zinc-800 rounded-[8px]'>
			<div className='flex justify-between gap-8 border-b border-b-zinc-800 px-7 py-3'>
				<p className='s-text min-w-[168px]'>Date & status</p>
				<div className='flex justify-between w-full max-w-[800px]'>
					<div className='flex justify-between w-full'>
						<p className='s-text'>Schedule</p>
						<p className='s-text'>Slot status</p>
						<p className='s-text'>Patient</p>
					</div>
					<div className='w-[100px]' />
				</div>
			</div>

			<div className=''>
				{workDaysArr.map((date, index) => {
					var schedule: ScheduleType | undefined = undefined;
					if (data && isPending === false) {
						const sch = data.scheduleArr.find(
							(s) => s.date.split("-")[2] === date.dayNumber
						);
						schedule = sch;
					}
					return (
						<div
							key={date.day + date.dayNumber + index}
							className='first:border-t-transparent flex justify-between gap-8 border-t border-t-zinc-800 min-h-[100px] px-7 py-6'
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
									<p
										className={cn(
											"font-mona text-[52px] leading-none text-white"
										)}
									>
										{date.dayNumber}
									</p>
									<div className=''>
										<p className='b-text text-white capitalize w-[44px]'>
											{date.day}
										</p>
										<p className='s-text capitalize'>{date.month}</p>
									</div>
								</div>

								<div className='flex'>
									{userPending === true ||
									isPending === true ||
									schedule === undefined ? (
										<Skeleton className='' />
									) : schedule !== undefined && schedule?.slots.length === 0 ? (
										<Link
											href={`/schedule/create-modify/${user?.$id}/${schedule.date}`}
											className={cn(
												"flex items-center gap-2 border border-zinc-800 hover:border-zinc-300 py-2 pl-3 pr-4 rounded-[8px]",
												"transition-colors duration-200 ease-in-out"
											)}
										>
											<Plus className='inline stroke-1 dc-icon' />
											<p className='text-white b-text'>Create schedule</p>
										</Link>
									) : (
										schedule !== undefined &&
										schedule?.slots.length > 0 && (
											<div
												className={cn(
													"border border-zinc-800 hover:border-zinc-300",
													"transition-all duration-300 ease-in-out"
												)}
											>
												<Link
													href={"/"}
													className={cn(
														"flex items-center gap-2 py-2 pl-3 pr-4 rounded-[8px]"
													)}
												>
													<Plus className='inline stroke-1 dc-icon' />
													<p
														className={cn("text-white b-text hover:text-black")}
													>
														Modify schedule
													</p>
												</Link>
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
													schedule?.slots.map((slot) => (
														<div
															key={slot.slot_number}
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
				})}
			</div>
		</div>
	);
};

export default WeekScheduleData;

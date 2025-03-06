"use client";
import { cn } from "@/lib/utils";
import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import { ScheduleType, WorkDayType } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Skeleton } from "../ui/skeleton";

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

	return (
		<div className='border border-zinc-800 rounded-[8px]'>
			<div className='flex justify-between gap-10 border-b border-b-zinc-800 px-7 py-3'>
				<p className='s-text min-w-[168px]'>Date & status</p>
				<div className='flex justify-between w-full max-w-[800px] gap-10'>
					<p className='s-text'>Schedule</p>
					<p className='s-text'>Status</p>
					<p className='s-text'>Patient</p>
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
							className='first:border-t-transparent flex justify-between gap-10 border-t border-t-zinc-800 min-h-[100px] px-7 py-6'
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
								<div className={cn("my-7 flex items-end gap-3")}>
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
							</div>

							{/* schedule */}
							<AnimatePresence>
								<motion.div
									initial={{ height: 0 }}
									animate={{ height: "auto" }}
									exit={{ height: 0 }}
									className='w-full max-w-[800px]'
								>
									{isPending === true ? (
										<div className=''></div>
									) : (
										<div className='flex justify-between'>
											{isPending === false && schedule?.slots.length === 0 ? (
												<div className='border border-white'>
													<p className='text-white'>hewl</p>
												</div>
											) : (
												isPending === false &&
												schedule?.slots.map((slot) => (
													<div
														key={slot.slot_number}
														className=''
													></div>
												))
											)}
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

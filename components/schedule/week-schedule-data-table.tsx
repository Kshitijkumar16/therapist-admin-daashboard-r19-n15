"use client";
import { cn, getLongDayName, getShortDayName } from "@/lib/utils";
import { useGetSchedules } from "@/mutations/schedule-feature/use-getSchedule";
import {
	LongDayType,
	ScheduleArrayType,
	ShortDayType,
	WorkDayType,
} from "@/types";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import WeekScheduleDataCell from "./week-schedule-data-cell";
import { MoreHorizontal } from "lucide-react";

interface WeekScheduleDataProps {
	workDaysArr: WorkDayType[];
	workDates: string[];
}

const WeekScheduleData = ({
	workDaysArr,
	workDates,
}: WeekScheduleDataProps) => {
	const { data, isPending } = useGetSchedules({
		workDates,
	});

	const { data: user, isPending: userPending } = useCurrent();

	return (
		<div className='border border-zinc-800 rounded-[8px] overflow-hidden overflow-x-scroll hide-scrollbar'>
			<div className='flex gap-7 border-b border-b-zinc-800 px-7 py-3 min-w-[1100px]'>
				<p className='s-text min-w-[252px]'>Date & status</p>
				<div className='flex gap-7 justify-between min-w-[800px] overflow-hidden'>
					<div className='flex gap-7'>
						<p className='s-text min-w-[308px]'>Schedule</p>
						<p className='s-text min-w-[140px]'>Status</p>
						<p className='s-text min-w-[200px]'>Patient</p>
					</div>
					<div className='w-[80px] flex justify-center'>
						<MoreHorizontal className='text-black select-none' />
					</div>
				</div>
			</div>

			<div className=''>
				{workDaysArr.map((date, index) => {
					var schedule: ScheduleArrayType | undefined = undefined;
					if (data && isPending === false) {
						const sch = data.scheduleArr.find(
							(s) => s.date.split("-")[2] === String(Number(date.dayNumber))
						);
						schedule = sch;
					}
					return (
						<div
							key={date.day + date.dayNumber + index}
							className={cn(
								"min-w-[1100px] border-t border-t-zinc-800 first:border-t-transparent"
							)}
						>
							<WeekScheduleDataCell
								schedule={schedule}
								isPending={isPending}
								date={date}
								userPending={userPending}
								user={user}
							/>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default WeekScheduleData;

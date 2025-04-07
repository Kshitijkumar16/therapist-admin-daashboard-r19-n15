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
								"border-t border-t-zinc-800 first:border-t-transparent"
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

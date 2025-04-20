"use client";
import { cn } from "@/lib/utils";
import { useGetSchedules } from "@/mutations/schedule-feature/use-getSchedule";
import { ScheduleArrayType, WorkDayType } from "@/types";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import WeekScheduleDataCell from "./week-schedule-data-cell";
import { useIdClicked } from "@/hooks/schedule/use-cell-clicked";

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

	const { idClicked } = useIdClicked();

	return (
		<div className='border border-zinc-800 rounded-[8px] overflow-x-scroll hide-scrollbar 2xl:max-w-full max-w-[1088px]'>
			<div className='flex border-b border-b-zinc-800 px-7 py-3 justify-between w-full min-w-[1100px]'>
				<p className='flex s-text whitespace-nowrap'>Date & status</p>
				<div className='flex gap-7 min-w-[700px] overflow-hidden'>
					<div className='flex gap-7'>
						<p className='s-text min-w-[308px]'>Schedule</p>
						<p className='s-text min-w-[136px]'>Status</p>
						<p className='s-text min-w-[176px]'>Patient</p>
					</div>
					<div className='w-[80px]'></div>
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
								"min-w-[1100px] border-t border-t-zinc-800 first:border-t-transparent",
								"transition-opacity duration-300 ease-in-out",
								idClicked !== null &&
									idClicked !== date.appWriteDate &&
									"opacity-25"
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

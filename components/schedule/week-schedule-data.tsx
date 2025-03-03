"use client";
import { cn } from "@/lib/utils";
import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import { WorkDayType } from "@/types";

interface WeekScheduleDataProps {
	workDaysArr: WorkDayType[];
	workDates: string[];
}

const WeekScheduleData = ({
	workDaysArr,
	workDates,
}: WeekScheduleDataProps) => {
	const { data: schedule, isPending: schedulePending } = useGetSchedule({
		workDates,
	});

	return (
		<div className=''>
			{workDaysArr.map((date, index) => {
				return (
					<div
						key={index}
						className='flex justify-between'
					>
						<div className={cn("flex flex-col items-center")}>
							<p className='b-text text-white/50 capitalize'>{date.day}</p>
							<p className={cn("subheading text-white mt-5")}>
								{date.dayNumber}
							</p>
							<p className='b-text text-white mt-2'>{date.month}</p>
						</div>
					</div>
				);
			})}
		</div>
	);
};

export default WeekScheduleData;

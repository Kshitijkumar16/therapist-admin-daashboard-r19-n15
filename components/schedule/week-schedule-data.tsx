"use client";
import { cn, extractAppTime } from "@/lib/utils";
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
	console.log(`work days arr: ` + workDaysArr);
	console.log(`workdates: ` + workDates);

	const {
		data: schedule,
		isPending,
		isError,
		error,
	} = useGetSchedule({
		workDates,
	});

	return (
		<div className=''>
			{workDaysArr.length > 0 &&
				workDaysArr.map((date, index) => {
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

"use client";

import {
	appFormatDate,
	checkRelativity,
	cn,
	generateWeekDays,
	getDayType,
	getMonthType,
	twoDigitDate,
} from "@/lib/utils";
import { CalendarCheck2, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useGetOffdays } from "@/mutations/schedule-feature/use-getOffDays";
import { WorkDayType } from "@/types";
import OffdaysSetter from "./offdays-setter";
import UpcomingScheduleStats from "./upcoming-schedule-stats";
import { useWeekOffset } from "@/hooks/schedule/use-weekoffset";
import WeekScheduleData from "./week-schedule-data";
import SkeletonSchedule from "./skeleton-schedule";

const UpcomingSchedule = () => {
	const [weekOffset, setWeekOffset] = useState<number>(1);
	const [weekArr, setWeekArr] = useState<Date[]>([]);
	const [workDaysArr, setWorkDaysArr] = useState<WorkDayType[]>([]);
	const [workDates, setWorkDates] = useState<string[]>([]);

	// Fetching off-days
	const { data: fetchedOffdaysArr, isPending: offDaysApiPending } =
		useGetOffdays();

	useEffect(() => {
		const days = generateWeekDays(weekOffset);
		setWeekArr(days);
		console.log("Week offset useffect ran");
	}, [weekOffset]);

	// filling off-days in Set
	useEffect(() => {
		if (offDaysApiPending === true || !fetchedOffdaysArr) return;

		const offDays = new Set<string>();
		fetchedOffdaysArr?.documents.forEach((day) => {
			offDays.add(day.day);
		});

		const tempArr: WorkDayType[] = [];
		const tempDates: string[] = [];
		weekArr.forEach((date) => {
			const day = getDayType(date.getDay());
			if (!offDays.has(day)) {
				tempArr.push({
					day: day,
					dayNumber: twoDigitDate(date.getDate()),
					month: getMonthType(date.getMonth()),
					relativity: checkRelativity(date.getDate()),
				});
				tempDates.push(appFormatDate(date));
			}
		});

		setWorkDaysArr(tempArr);
		setWorkDates(tempDates);
		console.log("work days useffect ran");
	}, [weekArr, offDaysApiPending, fetchedOffdaysArr]);

	const goToNextWeek = () => {
		setWeekOffset((prev) => prev + 1);
	};

	const goToPreviousWeek = () => {
		setWeekOffset((prev) => prev - 1);
	};

	return (
		<div className='dc-container group pb-8'>
			<div className='dc-header w-full'>
				<div className='dc-icon-div'>
					<CalendarCheck2 className='dc-icon' />
					<p className='dc-title'>Set upcoming schedule </p>
				</div>

				{/* week navigation */}
				<div className='flex gap-3'>
					<button
						onClick={goToPreviousWeek}
						disabled={weekOffset === 1}
						className={cn(
							"py-2 pr-4 pl-2 border rounded-[8px] ",
							"transition-colors duration-300 ease-in-out",
							"active:border-zinc-900",
							"disabled:pointer-events-none disabled:opacity-30",
							"border-zinc-900 hover:border-zinc-700",
							"flex items-center gap-2"
						)}
					>
						<ChevronLeft className='dc-icon' />
						<p className='b-text text-white font-light'>Prev week</p>
					</button>
					<button
						onClick={goToNextWeek}
						className={cn(
							"py-2 pl-4 pr-2 border rounded-[8px] ",
							"transition-colors duration-300 ease-in-out",
							"active:border-zinc-900",
							"border-zinc-900 hover:border-zinc-700",
							"flex items-center gap-2"
						)}
					>
						<p className='b-text text-white font-light'>Next week</p>
						<ChevronRight className='dc-icon' />
					</button>
				</div>
			</div>

			<div className='dc-content-div'>
				<div className='flex justify-between'>
					<OffdaysSetter />
					<UpcomingScheduleStats />
				</div>

				<div className='mt-16'>
					{workDaysArr.length > 0 ? (
						<WeekScheduleData
							workDaysArr={workDaysArr}
							workDates={workDates}
						/>
					) : (
						<SkeletonSchedule />
					)}
				</div>
			</div>
		</div>
	);
};

export default UpcomingSchedule;

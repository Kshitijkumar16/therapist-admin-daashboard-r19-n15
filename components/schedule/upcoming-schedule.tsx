"use client";

import {
	appFormatDate,
	checkRelativity,
	cn,
	generateWeekDays,
	getLongDayName,
	getLongMonthName,
	getShortDayName,
	getShortMonthName,
	twoDigitDate,
} from "@/lib/utils";
import {
	CalendarCheck2,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useGetOffdays } from "@/mutations/schedule-feature/use-getOffDays";
import { WorkDayType } from "@/types";
import OffdaysSetter from "./offdays-setter";
import WeekScheduleData from "./week-schedule-data";
import SkeletonSchedule from "./skeleton-schedule";
import { Skeleton } from "../ui/skeleton";
import { UpcomingScheduleTabs } from "@/constants/dashboard-index";
import { AnimatePresence, motion } from "framer-motion";
import UpcomingScheduleStats from "./upcoming-schedule-stats";
import { useScheduleTabs } from "@/hooks/schedule/use-schedule-tabs";
import IsScheduleLive from "./is-schedule-live";

const UpcomingSchedule = () => {
	const [weekOffset, setWeekOffset] = useState<number>(1);
	const [weekArr, setWeekArr] = useState<Date[]>([]);
	const [workDaysArr, setWorkDaysArr] = useState<WorkDayType[]>([]);
	const [workDates, setWorkDates] = useState<string[]>([]);

	const { activeTab, setTab } = useScheduleTabs();

	const [showTab, setShowTab] = useState<boolean>(true);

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
			const day = getShortDayName(date.getDay());
			const longDay = getLongDayName(date.getDay());
			if (!offDays.has(day)) {
				tempArr.push({
					day: longDay,
					dayNumber: twoDigitDate(date.getDate()),
					month: getLongMonthName(date.getMonth()),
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
			{/* top line */}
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

			{/* is live? */}
			<div className='dc-content-div'>
				<div className='flex'>
					{workDaysArr.length > 0 ? (
						<IsScheduleLive workDates={workDates} />
					) : (
						<Skeleton className='h-[34px] mb-1 w-[160px] rounded-[8px]' />
					)}
				</div>

				{/* content-heading */}
				<div className='mt-3'>
					{workDates.length > 0 ? (
						<div className='flex flex-col'>
							<p className='text-[40px] text-white font-mona capitalize'>
								{getLongMonthName(Number(workDates[0].split("-")[1]))}
								&nbsp;
								{twoDigitDate(
									Number(appFormatDate(weekArr[0]).split("-")[2])
								)}{" "}
								-{" "}
								{twoDigitDate(
									Number(
										appFormatDate(weekArr[weekArr.length - 1]).split("-")[2]
									)
								)}
							</p>
							<p className='s-text'>
								Here you can set available slots for the mentioned week.
							</p>
						</div>
					) : (
						<div className='flex flex-col'>
							<div className='flex items-center gap-3 mb-4'>
								<Skeleton className='h-[52px] w-[120px] rounded-[12px]' />
								<Skeleton className='h-[52px] w-[52px] rounded-[8px]' />
								<Skeleton className='h-[8px] w-[16px]' />
								<Skeleton className='h-[52px] w-[52px] rounded-[8px]' />
							</div>
							<Skeleton className='h-[20px] rounded-[8px] w-[400px]' />
						</div>
					)}
				</div>

				{/* tab selector */}
				<div className='mt-12 pb-3 flex items-center justify-between border-b border-b-zinc-800 w-full'>
					<div className='w-full flex'>
						{UpcomingScheduleTabs.map((tab, index) => (
							<div
								key={tab.value}
								className='flex justify-center items-center'
							>
								<button
									onClick={() => {
										if (tab.value === activeTab && showTab === true) {
											setShowTab(false);
										} else {
											setTab(tab.value);
											setShowTab(true);
										}
									}}
									disabled={workDates.length === 0}
									className='disabled:cursor-not-allowed '
								>
									<p
										className={cn(
											"b-text",
											tab.value === activeTab && showTab === true
												? "text-white"
												: "text-zinc-500 hover:text-white",
											"transition-colors duration-300 ease-in-out"
										)}
									>
										{tab.title}
									</p>
								</button>
								{index !== UpcomingScheduleTabs.length - 1 && (
									<div className='mx-6 h-[20px] w-[1px] bg-zinc-800' />
								)}
							</div>
						))}
					</div>
					<div className=''>
						<button
							onClick={() => {
								if (showTab === true) {
									setShowTab(false);
								} else {
									setShowTab(true);
								}
							}}
						>
							<ChevronDown
								className={cn(
									"dc-icon",
									showTab && "rotate-180",
									"transition-all duration-300 ease-in-out"
								)}
							/>
						</button>
					</div>
				</div>

				{/* tab data */}
				<AnimatePresence>
					{showTab && (
						<motion.div
							initial={{ height: 0 }}
							animate={{ height: "auto" }}
							exit={{ height: 0 }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
							className='overflow-hidden'
						>
							<Tabs workDates={workDates} />
						</motion.div>
					)}
				</AnimatePresence>

				{/* schedule data */}
				<div className='mt-10'>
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

const Tabs = ({ workDates }: { workDates: string[] }) => {
	const { activeTab } = useScheduleTabs();

	return (
		<div className=''>
			<div className='mt-5 mb-4'>
				<AnimatePresence mode='wait'>
					{activeTab === "Stats & info" && (
						<motion.div
							key='stats'
							initial={{ opacity: 0 }}
							animate={{
								opacity: 1,
								transition: { duration: 0.2, ease: "easeIn" },
							}}
							exit={{
								opacity: 0,
								transition: { duration: 0.2, ease: "easeOut" },
							}}
							className='h-[160px]'
						>
							{workDates.length === 0 ? (
								<div className=''>
									<Skeleton className='h-[20px] rounded-[8px] w-[180px]' />
									<Skeleton className='h-[20px] rounded-[8px] w-[280px] mt-2 ' />
									<Skeleton className='h-[20px] rounded-[8px] mt-7 w-[300px]' />
									<div className='flex gap-4 mt-4'>
										{Array(3)
											.fill(null)
											.map((_, index) => (
												<div
													key={index}
													className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'
												>
													<Skeleton className='rounded-xl h-3 aspect-square' />
													<Skeleton className='rounded-[8px] h-[24px] w-[80px]' />
													<Skeleton className='rounded-[8px] h-[24px] w-[32px]' />
												</div>
											))}
									</div>
								</div>
							) : (
								<UpcomingScheduleStats workDates={workDates} />
							)}
						</motion.div>
					)}
					{activeTab === "Rest days" && (
						<motion.div
							key='rest'
							initial={{ opacity: 0 }}
							animate={{
								opacity: 1,
								transition: { duration: 0.2, ease: "easeIn" },
							}}
							exit={{
								opacity: 0,
								transition: { duration: 0.2, ease: "easeOut" },
							}}
							className='h-[160px]'
						>
							<OffdaysSetter />
						</motion.div>
					)}
					{activeTab === "Quick actions" && (
						<motion.div
							key='quick'
							initial={{ opacity: 0 }}
							animate={{
								opacity: 1,
								transition: { duration: 0.2, ease: "easeIn" },
							}}
							exit={{
								opacity: 0,
								transition: { duration: 0.2, ease: "easeOut" },
							}}
							className='h-[160px]'
						>
							<p className='b-text text-white'>
								Some actions you may want
								<br />
								tbd
							</p>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
};

"use client";
import { CalendarDays, ChevronDown, MinusCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn, getLongDayName, getLongMonthName } from "@/lib/utils";
import { useModifyScheduleDrawer } from "@/hooks/schedule/use-modify-schedule-drawer";
import { useGetSingleDaySchedule } from "@/mutations/schedule-feature/use-getSingleDaySch";

import { Skeleton } from "../ui/skeleton";
import {
	ModifyScheduleTabs,
	ScheduleApplyType,
} from "@/constants/dashboard-index";
import { useEffect, useState } from "react";
import { useModifyScheduleTabs } from "@/hooks/schedule/use-modify-schedule-tabs";
import { motion, AnimatePresence } from "framer-motion";
import SlotLengthSetter from "./slot-length-setter";
import ModifyScheduleStats from "./modify-schedule-stats";
import { SlotType } from "@/types";
import { useGetSlotLength } from "@/mutations/schedule-feature/use-getSlotLength";
import ScheduleSetter from "./schedule-setter";
import { useActivateModifyScheduleTab } from "@/hooks/schedule/use-activate-slot-length-tab";
import StatusBox from "./status-box";

interface ModifyScheduleProps {
	params: { userid: string; sdate: string };
}

const EXIT_DURATION = 300; // in milliseconds

const ModifySchedule = ({ params }: ModifyScheduleProps) => {
	const searchParams = useSearchParams();

	const { setDrawer } = useModifyScheduleDrawer();

	const router = useRouter();

	const exit = () => {
		setDrawer(false);
		setTimeout(() => {
			router.back();
		}, EXIT_DURATION);
	};

	var title = "Schedule";
	const typeOfDrawer = searchParams.get("type");

	if (typeOfDrawer === "create") {
		title = "Create Schedule";
	} else if (typeOfDrawer === "modify") {
		title = "Modify Schedule";
	}

	const { data: scheduleData, isPending } = useGetSingleDaySchedule({
		date: params.sdate,
	});

	useEffect(() => {
		if (isPending === false) {
			console.log("from modify schedule: " + JSON.stringify(scheduleData));
		}
	}, [isPending]);

	const { activeTab, setTab } = useModifyScheduleTabs();

	const { showTab, setShowTab } = useActivateModifyScheduleTab();

	const { data: slotLength } = useGetSlotLength();

	return (
		<div className='max-w-[760px] md:min-w-[700px] min-w-[360px] min-h-[100svh]'>
			<div className='dc-header'>
				<div className='dc-icon-div'>
					<CalendarDays className='dc-icon' />
					<p className='dc-title'>{title}</p>
				</div>
				<div className=''>
					<button
						onClick={exit}
						className='group'
					>
						<div className='flex items-center gap-2'>
							<p
								className={cn(
									"b-text text-zinc-600 group-hover:text-white",
									"transition-all duration-200 ease-in-out"
								)}
							>
								close
							</p>
							<MinusCircle
								className={cn(
									"stroke-1 text-zinc-600 size-[16px] translate-y-[1px] group-hover:text-white",
									"transition-all duration-200 ease-in-out"
								)}
							/>
						</div>
					</button>
				</div>
			</div>

			<div className='dc-content-div h-[calc(100svh-72px)]'>
				{/* status */}
				<div className='flex'>
					<StatusBox
						dayLive={scheduleData?.dayLive!}
						isPending={isPending}
					/>
				</div>

				{/* date */}
				<div className={cn("mt-5")}>
					<p
						className={cn(
							"font-mona text-[40px] leading-none text-white capitalize"
						)}
					>
						{getLongDayName(new Date(params.sdate).getDay())},&nbsp;
						{params.sdate.split("-")[2]}&nbsp;
						{getLongMonthName(Number(params.sdate.split("-")[1]) - 1)}{" "}
					</p>
					<p className='s-text mt-3'>Edit schedule for the mentioned date.</p>
				</div>

				{/* tab selector */}
				<div className='mt-12 pb-3 flex items-center justify-between border-b border-b-zinc-800 w-full'>
					<div className='w-full flex'>
						{ModifyScheduleTabs.map((tab, index) => (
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
									disabled={isPending === true}
									className='disabled:cursor-not-allowed'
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
								{index !== ModifyScheduleTabs.length - 1 && (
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
									"dc-icon opacity-50 hover:opacity-100",
									showTab && "rotate-180",
									"transition-all duration-300 ease-in-out",
									"translate-y-1"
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
							<Tabs
								isPending={isPending}
								slotsArr={scheduleData?.slotsArr}
								lastUpdated={scheduleData?.lastUpdated}
								isLive={scheduleData?.dayLive}
								madeLiveOn={scheduleData?.dayMadeLiveOn}
								slotNumbers={scheduleData?.slotNumbers!}
							/>
						</motion.div>
					)}
				</AnimatePresence>

				{/* picker */}
				<ScheduleSetter
					isPending={isPending}
					slotLength={slotLength?.slotDoc.value}
					slotsArr={scheduleData?.slotsArr}
					scheduleDate={params.sdate}
					dayLive={scheduleData?.dayLive!}
				/>
			</div>
		</div>
	);
};

export default ModifySchedule;

const Tabs = ({
	isPending,
	slotsArr,
	lastUpdated,
	madeLiveOn,
	isLive,
	slotNumbers,
}: {
	isPending: boolean;
	slotsArr: SlotType[] | undefined;
	slotNumbers: { total: number; booked: number; available: number };
	lastUpdated:
		| {
				userId: string | undefined;
				time: string | undefined;
		  }
		| undefined;
	madeLiveOn: { value: string | undefined } | undefined;
	isLive: { value: boolean | undefined } | undefined;
}) => {
	const { activeTab } = useModifyScheduleTabs();

	return (
		<div className=''>
			<div className='mt-4 mb-4'>
				<AnimatePresence mode='wait'>
					{activeTab === "Information" && (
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
							className='h-[60px]'
						>
							{isPending === true ? (
								<div className=''>
									<Skeleton className='h-[20px] rounded-[8px] w-[180px]' />
									<Skeleton className='h-[20px] rounded-[8px] w-[280px] mt-2 ' />
									<Skeleton className='h-[20px] rounded-[8px] mt-7 w-[300px]' />
								</div>
							) : (
								<ModifyScheduleStats
									lastUpdated={lastUpdated}
									slotsArr={slotsArr}
									dayLive={isLive}
									madeLiveOn={madeLiveOn}
									slotNumbers={slotNumbers}
								/>
							)}
						</motion.div>
					)}
					{activeTab === "Slot length" && (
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
							className='h-[60px]'
						>
							<SlotLengthSetter />
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
};

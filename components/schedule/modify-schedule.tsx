"use client";
import { CalendarDays, ChevronDown, MinusCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn, getLongDayName, getLongMonthName } from "@/lib/utils";
import { useModifyScheduleDrawer } from "@/hooks/schedule/use-modify-schedule-drawer";
import { useGetSingleDaySchedule } from "@/mutations/schedule-feature/use-getSingleDaySch";

import { Skeleton } from "../ui/skeleton";
import { ModifyScheduleTabs } from "@/constants/dashboard-index";
import { useState } from "react";
import { useModifyScheduleTabs } from "@/hooks/schedule/use-modify-schedule-tabs";
import { motion, AnimatePresence } from "framer-motion";
import SlotLengthSetter from "./slot-length-setter";
import ModifyScheduleStats from "./modify-schedule-stats";
import { SlotType } from "@/types";
import { useGetSlotLength } from "@/mutations/schedule-feature/use-getSlotLength";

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

	const { data, isPending } = useGetSingleDaySchedule({
		date: params.sdate,
	});

	const { activeTab, setTab } = useModifyScheduleTabs();
	const [showTab, setShowTab] = useState<boolean>(false);

	const { data: slotLength } = useGetSlotLength();

	return (
		<div className='max-w-[720px] md:min-w-[700px] min-w-[360px]'>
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

			<div className='dc-content-div'>
				{/* status */}
				<div className='flex'>
					<div className='sub-container flex items-center gap-3 px-4 py-1.5 rounded-[8px]'>
						{isPending === true ? (
							<Skeleton className='h-2 rounded-full aspect-square' />
						) : (
							<div
								className={cn(
									"h-2 rounded-full aspect-square",
									data?.dayLive.value === undefined
										? "bg-zinc-700"
										: data?.dayLive.value !== undefined &&
										  data?.dayLive.value === false
										? "bg-yellow-500"
										: data?.dayLive.value !== undefined &&
										  data?.dayLive.value === true &&
										  "bg-red-600 animate-pulse"
								)}
							/>
						)}

						{isPending === true ? (
							<Skeleton className='w-[60px] h-[16px] rounded-[8px]' />
						) : (
							<div>
								{data?.dayLive.value === undefined ? (
									<p className='b-text text-zinc-500'>No data</p>
								) : data?.dayLive.value !== undefined &&
								  data?.dayLive.value === false ? (
									<p className='b-text text-white'>Paused</p>
								) : (
									data?.dayLive.value !== undefined &&
									data?.dayLive.value === true && (
										<p className='b-text text-white'>Live</p>
									)
								)}
							</div>
						)}
					</div>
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
							<Tabs
								isPending={isPending}
								slotsArr={data?.slotsArr}
								lastUpdated={data?.lastUpdated}
								isLive={data?.dayLive}
								madeLiveOn={data?.dayMadeLiveOn}
								slotNumbers={data?.slotNumbers!}
							/>
						</motion.div>
					)}
				</AnimatePresence>

				{/* stats */}
				<div className=''></div>

				<div className='mt-40'>
					<p className='b-text text-white'>{data?.slotsArr.length}</p>
				</div>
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
				userName: string | undefined;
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

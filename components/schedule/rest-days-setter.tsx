"use client";
import { useRestDaysModal } from "@/hooks/schedule/use-rest-days-modal";
import { cn, getLongDayFromShort } from "@/lib/utils";
import { Leaf, Loader, MinusCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { ScheduleWeek } from "@/constants/dashboard-index";
import { ShortDayType } from "@/types";
import { useGetOffdaysWeek } from "@/mutations/schedule-feature/use-getOffDaysWeek";
import { AnimatePresence, motion } from "framer-motion";
import { useSetOffDays } from "@/mutations/schedule-feature/use-setOffDays";
import { toast } from "sonner";
import { useGetFutureSchedule } from "@/mutations/schedule-feature/use-check-future-schedule";

interface RestDaysSetterProps {
	params: { userid: string };
}

const EXIT_DURATION = 300; // in milliseconds

const RestDaysSetter = ({ params }: RestDaysSetterProps) => {
	const { modal, setModal } = useRestDaysModal();

	const { data: daysArr, isPending, refetch } = useGetOffdaysWeek();

	const { mutate: updateOffDays, isPending: settingPending } = useSetOffDays();

	const { data: scheduleExists, isPending: scheduleExistsPending } =
		useGetFutureSchedule();

	const [activateSaveButton, setActivateSaveButton] = useState<boolean>(false);

	const [controlArr, setControlArr] = useState<
		{ day: ShortDayType; offday: boolean; id: string }[] | []
	>([]);

	const router = useRouter();

	const callRefresh = () => {
		window.location.reload();
	};

	useEffect(() => {
		setModal(true);
	}, [setModal]);

	// Initialize controlArr from daysArr when data is loaded
	useEffect(() => {
		if (
			activateSaveButton === true &&
			(isPending === true || scheduleExistsPending === true)
		) {
			setActivateSaveButton(false);
		}

		if (daysArr && !isPending) {
			const newControlArr = daysArr.documents.map((day) => ({
				day: day.day,
				offday: day.offday,
				id: day.$id,
			}));

			setControlArr(newControlArr);
		}
	}, [daysArr, isPending, scheduleExists]);

	// Manage save button activation
	useEffect(() => {
		if (controlArr.length === 7 && daysArr) {
			let hasChanges = false;

			for (const dayOfControl of controlArr) {
				const dayOfData = daysArr.documents.find(
					(d) => d.day === dayOfControl.day
				);

				if (dayOfControl.offday !== dayOfData?.offday) {
					hasChanges = true;
					break;
				}
			}
			setActivateSaveButton(hasChanges);
		}
	}, [controlArr, daysArr]);

	const toggleOffDay = (day: ShortDayType) => {
		setControlArr((prev) =>
			prev.map((item) =>
				item.day === day ? { ...item, offday: !item.offday } : item
			)
		);
	};

	const saveChanges = () => {
		if (scheduleExists?.value === true) {
			toast.warning("Please clear any upcoming schedule", {
				description: "Cant change rest-days when some schedule already exists.",
				richColors: true,
			});

			if (daysArr && isPending === false) {
				const newControlArr = daysArr.documents.map((day) => ({
					day: day.day,
					offday: day.offday,
					id: day.$id,
				}));
				setControlArr(newControlArr);
			}

			return;
		}

		updateOffDays(
			{
				json: { offDays: controlArr },
			},
			{
				onError: (error: any) => {
					toast.error("Something went wrong!", {
						richColors: true,
						description: error,
					});
				},
				onSuccess: () => {
					toast.success("Rest days updated!", {
						richColors: true,
						action: {
							label: "Okay",
							onClick: () => {
								console.log("okay");
							},
						},
					});
					const freshArr: [] = [];
					setControlArr(freshArr);
					setActivateSaveButton(false);
					refetch();
					callRefresh();
				},
			}
		);
	};

	const exit = () => {
		setModal(false);
		setTimeout(() => {
			router.back();
		}, EXIT_DURATION);
	};

	return (
		<div className='max-w-[720px] md:min-w-[700px] min-w-[360px] min-h-[100svh]'>
			<div className='dc-header'>
				<div className='dc-icon-div'>
					<Leaf className='dc-icon' />
					<p className='dc-title'>Set rest days</p>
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
				<div className='dc-shadow-top opacity-50' />
			</div>

			{/* content */}
			<div className='dc-content-div h-[calc(100svh-80px)]'>
				<div className='mt-0'>
					<p
						className={cn(
							"font-mona text-[40px] leading-none text-white capitalize"
						)}
					>
						Rest days
					</p>
					<p className='s-text mt-3'>
						Make sure to delete any upcoming schedule before changing this.
					</p>
				</div>

				{/* table header */}
				<div className='mt-12 py-2 flex justify-between border-b border-b-zinc-800 px-5'>
					<p className='s-text w-[120px]'>Day</p>
					<p className='s-text w-[100px]'>Status</p>
					<p className='s-text w-[120px]'>Toggle</p>
				</div>
				{/* table */}
				<div className='flex flex-col'>
					{ScheduleWeek.map((day, index) => {
						const dayData = controlArr.find((d) => d.day === day);

						return (
							<div
								key={day + index}
								className=''
							>
								<button
									onClick={() => toggleOffDay(day)}
									className='w-full cursor-default'
								>
									<div
										className={cn(
											"w-full border-b border-b-zinc-900 py-5 hover:bg-zinc-950/40 px-5 flex justify-between",
											"transition-colors duration-300 ease-in-out"
										)}
									>
										<p className='b-text capitalize text-white/95 w-[120px] text-left'>
											{getLongDayFromShort(day)}
										</p>
										<div className='w-[100px]'>
											<AnimatePresence>
												{isPending === true ||
												!dayData ||
												controlArr.length !== 7 ? (
													<Skeleton className='w-full rounded-[4px] h-[20px]' />
												) : dayData.offday ? (
													<motion.div
														initial={{ opacity: 0 }}
														animate={{ opacity: 1 }}
														exit={{ opacity: 0 }}
														transition={{ duration: 0.3, ease: "easeInOut" }}
														className='flex gap-2 items-center '
													>
														<div
															className={cn(
																"h-2 rounded-full aspect-square",
																"bg-green-600"
															)}
														/>
														<p className='b-text text-green-600'>Rest</p>
													</motion.div>
												) : (
													<motion.div
														initial={{ opacity: 0 }}
														animate={{ opacity: 1 }}
														exit={{ opacity: 0 }}
														transition={{ duration: 0.3, ease: "easeInOut" }}
														className='flex gap-2 items-center '
													>
														<div
															className={cn(
																"h-2 rounded-full aspect-square",
																"bg-yellow-700"
															)}
														/>
														<p className='b-text text-yellow-600'>Work</p>
													</motion.div>
												)}
											</AnimatePresence>
										</div>

										<div className='cursor-pointer w-[120px]'>
											{isPending === true ||
											!dayData ||
											controlArr.length !== 7 ? (
												<Skeleton className='h-[20px] w-[60px] rounded-[4px]' />
											) : (
												<div
													className={cn(
														"h-[24px] rounded-full w-[44px] py-[2px] px-[2px]",
														"transition-colors duration-300 ease-in-out",
														dayData.offday === true
															? "bg-white/80"
															: "bg-zinc-900"
													)}
												>
													<motion.div
														animate={{
															x: dayData.offday === true ? "100%" : 0,
														}}
														transition={{ duration: 0.3, ease: "easeInOut" }}
														className={cn(
															"bg-zinc-950 rounded-full aspect-square h-full"
														)}
													/>
												</div>
											)}
										</div>
									</div>
								</button>
							</div>
						);
					})}
				</div>

				{/* button */}
				<div className='mt-14'>
					<button
						disabled={!activateSaveButton}
						className={cn("flex")}
						onClick={() => {
							saveChanges();
						}}
					>
						<div
							className={cn(
								"flex gap-3",
								"py-2 px-4 rounded-[8px] b-text border",
								"transition-colors duration-300 ease-in-out",
								activateSaveButton
									? "border-white bg-black text-white hover:bg-white hover:text-black"
									: "border-zinc-800 bg-black text-zinc-600 cursor-default"
							)}
						>
							<span>Save Changes</span>
							<AnimatePresence>
								{settingPending === true && (
									<motion.div
										initial={{ scale: 0 }}
										animate={{ scale: 1 }}
										exit={{ scale: 0 }}
										transition={{ duration: 0.3, ease: "easeInOut" }}
									>
										<Loader className='inline stroke-1 size-[20px] animate-spin' />
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					</button>

					<div className='border-b border-b-zinc-800 mt-6'></div>

					<p className='s-text leading-relaxed mt-3'>
						These changes will apply to all your schedule weeks, including
						current (on-going) week. Make sure to delete any schedule before
						editing this.
					</p>
				</div>

				{/* content div end */}
			</div>
			<div className='dc-shadow-bottom opacity-50' />
		</div>
	);
};

export default RestDaysSetter;

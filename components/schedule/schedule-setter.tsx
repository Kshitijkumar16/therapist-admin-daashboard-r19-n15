import {
	appFormatDate,
	calcStartandEndTime,
	cn,
	generateApplyWeek,
	getLongDayName,
	getShortDayName,
	hourSlotInputValidation,
	minuteSlotInputValidation,
	twoDigitDate,
} from "@/lib/utils";
import {
	ChevronDown,
	Circle,
	Hash,
	Info,
	Loader,
	Plus,
	Trash,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { AnimatePresence, motion } from "framer-motion";
import { useActivateModifyScheduleTab } from "@/hooks/schedule/use-activate-slot-length-tab";
import { useModifyScheduleTabs } from "@/hooks/schedule/use-modify-schedule-tabs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addSlotFormSchema } from "@/validators/schedule-schemas";
import { SlotType, WorkDayType } from "@/types";
import {
	localSlotIDEnum,
	MeridiemEnum,
	ScheduleApplyType,
	ScheduleSaveType,
} from "@/constants/dashboard-index";
import { Form, FormField, FormItem } from "../ui/form";
import { z } from "zod";
import { Button } from "../ui/button";
import { AddSlotInput } from "../ui/add-slot-input";

import { ID } from "node-appwrite";
import { useGetSingleDaySchedule } from "@/mutations/schedule-feature/use-getSingleDaySch";
import { useScheduleSetterIsDirty } from "@/hooks/schedule/use-schedule-setter-isdirty";
import { toast } from "sonner";
import { useUploadSchedule } from "@/mutations/schedule-feature/use-upload-schedule";
import { useDeleteScheduleSlot } from "@/mutations/schedule-feature/use-delete-schedule-slot";
import { useRouter } from "next/navigation";
import { Span } from "next/dist/trace";
import { useCleanScheduleByDate } from "@/mutations/schedule-feature/use-clean-schedule-by-date";
import { json } from "stream/consumers";
import { useGetOnlyOffdays } from "@/mutations/schedule-feature/use-getOnlyOffDays";

interface ScheduleSetterProps {
	isPending: boolean;
	slotLength: number;
	slotsArr: SlotType[] | undefined;
	scheduleDate: string;
	dayLive: { value: boolean | undefined };
}

const ScheduleSetter = ({
	isPending,
	slotsArr,
	slotLength,
	scheduleDate,
	dayLive,
}: ScheduleSetterProps) => {
	const callRefresh = () => {
		window.location.reload();
	};

	const {
		mutate: uploadSchedule,
		isPending: uploadPending,
		error: uploadError,
	} = useUploadSchedule();

	const {
		mutate: cleanScheduleByDate,
		isPending: cleanSchedulePending,
		error: CleanScheduleError,
	} = useCleanScheduleByDate();

	const { refetch, isRefetching } = useGetSingleDaySchedule({
		date: scheduleDate,
	});

	const { data: fetchedOffdaysArr, isPending: offDaysApiPending } =
		useGetOnlyOffdays();

	const [controlArr, setControlArr] = useState<SlotType[] | undefined>(
		undefined
	);

	// contains raw dates
	const [weekDates, setWeekDates] = useState<string[]>([]);
	// contains only dates (adjusted to appwrite +1)
	const [workDates, setWorkDates] = useState<string[]>([]);

	const { isScheduleDirty, setIsScheduleDirty } = useScheduleSetterIsDirty();

	const [showAdder, setShowAdder] = useState<boolean>(false);
	const [showOptions, setShowOptions] = useState<boolean>(false);

	const [applyType, setApplyType] = useState<ScheduleApplyType>(
		ScheduleApplyType.singleDay
	);
	const [saveType, setSaveType] = useState<ScheduleSaveType>(
		ScheduleSaveType.saveLive
	);

	const [formMeridien, setFormMeridien] = useState<MeridiemEnum | null>(null);

	const { setShowTab } = useActivateModifyScheduleTab();
	const { setTab } = useModifyScheduleTabs();

	// generate week per offset value
	useEffect(() => {
		const days = generateApplyWeek(scheduleDate);
		setWeekDates(days);
	}, [scheduleDate]);

	// filling off-days in Set and filtering week
	useEffect(() => {
		if (
			offDaysApiPending === true ||
			!fetchedOffdaysArr ||
			!weekDates ||
			weekDates.length < 1
		)
			return;

		const offDays = new Set<string>();
		fetchedOffdaysArr?.documents.forEach((day) => {
			offDays.add(day.day);
		});

		const tempDates: string[] = [];

		weekDates.forEach((date) => {
			const day = getShortDayName(new Date(date).getDay());
			if (!offDays.has(day)) {
				tempDates.push(appFormatDate(new Date(date)));
			}
		});

		if (tempDates.length === 0) {
			toast.warning("All days are set as rest days.", {
				description: "Needs at least one work day to set schedule.",
				richColors: true,
			});
		}

		setWorkDates(tempDates);
	}, [weekDates, offDaysApiPending, fetchedOffdaysArr]);

	// initialize controlArr and fill values if they exist
	useEffect(() => {
		if (isPending === false && slotsArr) {
			if (slotsArr.length === 0) {
				const newControlArr: [] = [];
				setControlArr(newControlArr);
			} else if (slotsArr.length > 0) {
				const newControlArr = slotsArr.map((slot) => ({
					...slot,
				}));

				setControlArr(newControlArr);

				const sortedControlArr = newControlArr.sort((a, b) => {
					if (!a.slot_start_time || !b.slot_start_time) {
						console.error("Found undefined slot_start_time:", { a, b });
						return 0;
					}

					let returnValue = 0;

					const timeA = a.slot_start_time.split(" ");
					const timeB = b.slot_start_time.split(" ");

					const [timePartA, meridienA] = timeA;
					const [timePartB, meridienB] = timeB;

					const [hourA, minuteA] = timePartA.split("-").map(Number);
					const [hourB, minuteB] = timePartB.split("-").map(Number);

					if (meridienA === MeridiemEnum.AM && meridienB === MeridiemEnum.PM) {
						returnValue = -1;
					} else if (
						meridienA === MeridiemEnum.PM &&
						meridienB === MeridiemEnum.AM
					) {
						returnValue = 1;
					} else if (meridienA === meridienB) {
						if (Number(hourA) < Number(hourB)) {
							returnValue = -1;
						} else if (Number(hourA) > Number(hourB)) {
							returnValue = 1;
						} else if (Number(hourA) === Number(hourB)) {
							if (Number(minuteA) < Number(minuteB)) {
								returnValue = -1;
							} else if (Number(minuteA) > Number(minuteB)) {
								returnValue = 1;
							}
						}
					}

					//  return negative number if a should come before b
					return returnValue;
				});

				setControlArr(sortedControlArr);
			}
		}
	}, [isPending]);

	const form = useForm({
		resolver: zodResolver(addSlotFormSchema),
		defaultValues: {
			hour: "",
			minute: "",
		},
	});

	const addSubmitedSlot = (values: z.infer<typeof addSlotFormSchema>) => {
		if (!values || !formMeridien) return;

		const { startTime, endTime } = calcStartandEndTime({
			shour: values.hour,
			sminute: values.minute,
			slotLength,
			meridien: formMeridien,
		});

		const duplicateSlot = controlArr?.find(
			(slot) =>
				slot.slot_start_time === startTime && slot.slot_end_time === endTime
		);

		if (duplicateSlot) {
			toast.warning("A slot with this time already exists.", {
				richColors: true,
			});
			return;
		}

		const x: SlotType[] = [];

		if (values) {
			x.push({
				slotLive: false,
				slot_start_time: startTime,
				slot_end_time: endTime,
				slot_status: "available",
				localId: localSlotIDEnum.newSlot + ID.unique(),
			});
		}

		if (controlArr !== undefined) {
			const newControlArr: SlotType[] = [...controlArr, ...x];

			const sortedControlArr = newControlArr.sort((a, b) => {
				if (!a.slot_start_time || !b.slot_start_time) {
					console.error("Found undefined slot_start_time:", { a, b });
					return 0;
				}

				let returnValue = 0;

				const timeA = a.slot_start_time.split(" ");
				const timeB = b.slot_start_time.split(" ");

				const [timePartA, meridienA] = timeA;
				const [timePartB, meridienB] = timeB;

				const [hourA, minuteA] = timePartA.split("-").map(Number);
				const [hourB, minuteB] = timePartB.split("-").map(Number);

				if (meridienA === MeridiemEnum.AM && meridienB === MeridiemEnum.PM) {
					returnValue = -1;
				} else if (
					meridienA === MeridiemEnum.PM &&
					meridienB === MeridiemEnum.AM
				) {
					returnValue = 1;
				} else if (meridienA === meridienB) {
					if (Number(hourA) < Number(hourB)) {
						returnValue = -1;
					} else if (Number(hourA) > Number(hourB)) {
						returnValue = 1;
					} else if (Number(hourA) === Number(hourB)) {
						if (Number(minuteA) < Number(minuteB)) {
							returnValue = -1;
						} else if (Number(minuteA) > Number(minuteB)) {
							returnValue = 1;
						}
					}
				}

				//  return negative number if a should come before b
				return returnValue;
			});

			setControlArr(sortedControlArr);
		}
	};

	// useffect to manage dirty state
	useEffect(() => {
		if (!controlArr || !slotsArr) return;

		if (controlArr.length !== slotsArr.length) {
			setIsScheduleDirty(true);
		}

		// Deep comparison of slot contents
		for (const slot of controlArr) {
			if (slot.localId && slot.localId?.startsWith(localSlotIDEnum.newSlot)) {
				setIsScheduleDirty(true);
			}
		}
	}, [controlArr]);

	const onDeletePress = (slot: SlotType) => {
		if (slot.localId?.startsWith(localSlotIDEnum.newSlot)) {
			const newControlArr = controlArr?.filter(
				(s) => s.localId !== slot.localId
			);
			setControlArr(newControlArr);
		} else {
			const newControlArr = controlArr?.filter((s) => s.$id !== slot.$id);
			setControlArr(newControlArr);
		}
	};

	const saveSchedule = async () => {
		if (isScheduleDirty === true) {
			if (applyType === ScheduleApplyType.entireWeek) {
				cleanScheduleByDate(
					{ json: { dates: weekDates } },
					{
						onSuccess: () => {
							uploadSchedule(
								{
									json: {
										applyWeekArr: workDates,
										saveType,
										applyType,
										slotsArr: controlArr!,
										scheduleDate,
									},
								},
								{
									onSuccess: () => {
										toast.success("Upload complete.", { richColors: true });
										setIsScheduleDirty(false);
										callRefresh();
									},
									onError: () => {
										toast.error("Something went wrong.", {
											description: uploadError?.message,
											richColors: true,
										});
										console.log(JSON.stringify(uploadError));
									},
								}
							);
						},
					}
				);
			} else if (applyType === ScheduleApplyType.singleDay) {
				cleanScheduleByDate(
					{
						json: { dates: [scheduleDate] },
					},
					{
						onSuccess: () => {
							uploadSchedule(
								{
									json: {
										applyWeekArr: workDates,
										saveType,
										applyType,
										slotsArr: controlArr!,
										scheduleDate,
									},
								},
								{
									onSuccess: () => {
										toast.success("Upload complete.", { richColors: true });
										setIsScheduleDirty(false);
										callRefresh();
									},
									onError: () => {
										toast.error("Something went wrong.", {
											description: uploadError?.message,
											richColors: true,
										});
										console.log(JSON.stringify(uploadError));
									},
								}
							);
						},
					}
				);
			}
		}
	};

	return (
		<div className='w-full'>
			<div className='mt-12 border border-zinc-800 rounded-[8px]'>
				<div className='overflow-x-scroll max-w-[640px] hide-scrollbar'>
					<div className='w-[calc(320px+320px+100px)]'>
						{/* table header */}
						<div className='flex items-center border-b border-b-zinc-800 px-7 py-3 w-full'>
							<AnimatePresence>
								{showAdder == true && controlArr?.length !== 0 && (
									<motion.div
										initial={{ width: 0, opacity: 0 }}
										animate={{ width: "auto", opacity: 1 }}
										exit={{ width: 0, opacity: 0 }}
										transition={{ duration: 0.3, ease: "easeInOut" }}
										className='flex'
									>
										<Hash className='stroke-transparent select-none size-[12px]' />
									</motion.div>
								)}
							</AnimatePresence>

							<motion.div
								style={{ x: showAdder ? 32 : 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className='flex gap-7'
							>
								<p className='s-text w-[320px] text-left'>Time</p>
								<p className='s-text w-[320px] text-left'>Status</p>
							</motion.div>
						</div>

						<motion.div
							initial={{ height: 0 }}
							animate={{ height: "auto" }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
							className='overflow-y-hidden hide-scrollbar'
						>
							<AnimatePresence>
								{isPending === true || controlArr === undefined ? (
									// skeleton
									<motion.div
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: "auto", opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										transition={{ duration: 0.3 }}
										key={"skeleton"}
										className=''
									>
										{Array(4)
											.fill(null)
											.map((_, index) => (
												<div
													key={index}
													className='flex px-7 gap-7 border-b border-b-zinc-900 py-5 w-[calc(320px+320px+100px)]'
												>
													<div className='w-[320px] flex items-center gap-2'>
														<Skeleton className='rounded-[4px] h-[20px] w-[100px]' />
														<Skeleton className='rounded-[4px] h-[4px] w-[10px]' />
														<Skeleton className='rounded-[4px] h-[20px] w-[100px]' />
													</div>
													<div className='w-[320px] flex items-center justify-start'>
														<Skeleton className='rounded-full h-[20px] w-[80px]' />
														<Skeleton className=' rounded-full aspect-square w-[32px] ml-16' />
														<Skeleton className=' rounded-[4px] w-[100px] h-[20px] ml-3' />
													</div>
												</div>
											))}
									</motion.div>
								) : controlArr.length === 0 ? (
									// empty state
									<motion.div
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: "auto", opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										transition={{ duration: 0.3 }}
										key={"empty"}
										className='w-[calc(320px+320px+100px)]'
									>
										<p className='px-7 s-text py-5 hover:bg-zinc-950/50 border-b border-b-zinc-900'>
											<Circle className='inline stroke-1 size-[16px] -translate-y-[1px]' />
											<span className='ml-3'>
												When you create slots, they will appear here.
											</span>
										</p>
									</motion.div>
								) : (
									controlArr.length > 0 && (
										// content
										<motion.div
											initial={{ height: 0, opacity: 0 }}
											animate={{ height: "auto", opacity: 1 }}
											exit={{ height: 0, opacity: 0 }}
											transition={{ duration: 0.3 }}
											key={"content"}
											className='w-full'
										>
											{controlArr.map((slot, index) => (
												<div
													key={`${slot.slot_number}-` + index}
													className={cn(
														"px-7 border-b border-b-zinc-900 py-5 w-[calc(320px+320px+100px)]"
													)}
												>
													<AnimatePresence>
														<motion.div
															initial={{ height: 0, opacity: 0 }}
															animate={{ height: "auto", opacity: 1 }}
															exit={{ height: 0, opacity: 0 }}
															transition={{ duration: 0.3, ease: "easeInOut" }}
														>
															<div className='flex'>
																<AnimatePresence>
																	{showAdder === true && (
																		<motion.div
																			initial={{ opacity: 0, width: 0 }}
																			animate={{ opacity: 1, width: "auto" }}
																			exit={{ opacity: 0, width: 0 }}
																			transition={{
																				duration: 0.3,
																				ease: "easeInOut",
																			}}
																			className='flex items-center origin-center justify-center h-[38px]'
																		>
																			<motion.button
																				initial={{ scale: 0 }}
																				animate={{ scale: 1 }}
																				exit={{ scale: 0 }}
																				type='button'
																				onClick={() => {
																					onDeletePress(slot);
																				}}
																				className='h-full w-full flex justify-center items-center group/removebutton'
																			>
																				<Trash
																					className={cn(
																						"size-[16px] group-hover/removebutton:stroke-white stroke-zinc-600",
																						"transition-colors duration-300 ease-in-out"
																					)}
																				/>
																			</motion.button>
																		</motion.div>
																	)}
																</AnimatePresence>
																<motion.div
																	animate={{ x: showAdder ? 28 : 0 }}
																	transition={{
																		duration: 0.3,
																		ease: "easeInOut",
																	}}
																	className='flex gap-7'
																>
																	{/* time */}
																	<div className='w-[320px] flex items-center gap-4'>
																		<p className='text-white font-mona text-[16px] lowercase font-light tracking-wider border border-zinc-800 rounded-[8px] px-4 py-1.5 whitespace-nowrap text-center w-[112px]'>
																			{slot.slot_start_time}
																		</p>
																		<div className='rounded-full bg-white h-[1px] w-[8px]' />
																		<p className='text-white font-mona text-[16px] lowercase font-light tracking-wider border border-zinc-800 rounded-[8px] px-4 py-1.5 whitespace-nowrap text-center w-[112px]'>
																			{slot.slot_end_time}
																		</p>
																	</div>
																	<div className='w-[320px] flex items-center justify-start'>
																		{slot.$createdAt && (
																			<div
																				className={cn(
																					"flex justify-center items-center w-[92px] py-0.5 rounded-full border",
																					slot.slot_status === "booked"
																						? "border-yellow-500"
																						: slot.slot_status ===
																								"available" &&
																								"border-green-800"
																				)}
																			>
																				<p
																					className={cn(
																						"b-text rounded-full",
																						slot.slot_status === "booked"
																							? "text-yellow-500"
																							: slot.slot_status ===
																									"available" &&
																									"text-green-800"
																					)}
																				>
																					{slot.slot_status === "booked"
																						? "booked"
																						: slot.slot_status ===
																								"available" && "free"}
																				</p>
																			</div>
																		)}
																		{!slot.$createdAt && (
																			<div
																				className={cn(
																					"flex justify-center items-center w-[92px] py-0.5 rounded-full border",
																					"border-red-800"
																				)}
																			>
																				<p
																					className={cn(
																						"b-text rounded-full",
																						"text-red-700"
																					)}
																				>
																					unsaved
																				</p>
																			</div>
																		)}

																		{slot.$createdAt &&
																			slot.slot_status === "booked" && (
																				<div>
																					<Skeleton className=' rounded-full aspect-square w-[32px] ml-16' />
																					<Skeleton className=' rounded-[4px] w-[100px] h-[20px] ml-3' />
																				</div>
																			)}
																	</div>
																</motion.div>
															</div>
														</motion.div>
													</AnimatePresence>
												</div>
											))}
										</motion.div>
									)
								)}
							</AnimatePresence>
						</motion.div>
					</div>
				</div>

				{/* adder */}
				<div className=''>
					{controlArr === undefined || isPending === true ? (
						<Skeleton className='h-[46px]' />
					) : (
						<button
							type='button'
							onClick={() => {
								setShowAdder((prev) => (prev = !prev));
							}}
							className={cn(
								"flex group/button justify-between items-center",
								"px-7 py-3 w-full b-text",
								"transition-all duration-300 ease-in-out",
								showAdder ? "rounded-b-none" : "rounded-b-[8px]",
								"bg-zinc-950 hover:bg-zinc-950/60"
							)}
						>
							<div className='flex gap-3'>
								<Plus
									className={cn(
										"size-[20px] stroke-1",
										"transition-colors duration-300 ease-in-out",
										"text-white"
									)}
								/>
								<p
									className={cn(
										"b-text ",
										"transition-colors duration-300 ease-in-out",
										"text-white"
									)}
								>
									{dayLive.value === undefined
										? controlArr.length > 0
											? `Add a slot`
											: `Create a slot`
										: (dayLive.value === false || dayLive.value === true) &&
										  "Edit slots"}
								</p>
							</div>

							<div className='relative flex flex-col justify-center items-center -translate-x-[8px]'>
								<div
									className={cn(
										"bg-white h-[2px] w-4 absolute origin-center",
										"transition-all duration-300 ease-in-out",
										showAdder === true
											? "-top-[1px] -rotate-45"
											: "top-0.5 rotate-0"
									)}
								></div>
								<div
									className={cn(
										"bg-white h-[2px] w-4 absolute origin-center",
										"transition-all duration-300 ease-in-out",
										showAdder === true
											? "-bottom-[1px] rotate-45"
											: "bottom-0.5 rotate-0"
									)}
								></div>
							</div>
						</button>
					)}

					<div className='overflow-hidden'>
						<AnimatePresence>
							{showAdder === true && (
								<motion.div
									initial={{ height: 0 }}
									animate={{ height: "auto" }}
									exit={{ height: 0 }}
									transition={{ duration: 0.3, ease: "easeInOut" }}
									className='px-7'
								>
									<div className='overflow-hidden'>
										<p className='s-text mt-8 mb-4'>Enter start time</p>
										<Form {...form}>
											<form onSubmit={form.handleSubmit(addSubmitedSlot)}>
												{/* form parent */}
												<div className='flex justify-between border-b border-b-zinc-800 pb-8 px-[2px]'>
													{/* form fields */}
													<div className='flex items-center'>
														{/* hours */}
														<FormField
															control={form.control}
															name='hour'
															render={({ field }) => (
																<FormItem>
																	<div className=''>
																		{/* hour  */}
																		<AddSlotInput
																			id='hour-input'
																			{...field}
																			placeholder={twoDigitDate(
																				new Date().getHours() > 13
																					? new Date().getHours() - 12
																					: new Date().getHours()
																			)}
																			autoComplete='off'
																			maxLength={2}
																			value={field.value}
																			onClick={(e) => {
																				const input =
																					e.target as HTMLInputElement;
																				input.select();
																			}}
																			onKeyDownCapture={(e) => {
																				if (
																					document.activeElement === e.target &&
																					e.key === "ArrowRight"
																				) {
																					const targetElement =
																						document.getElementById(
																							"minute-input"
																						);
																					if (targetElement) {
																						targetElement.focus();
																						e.preventDefault();
																					}
																				}
																			}}
																			onFocus={(e) => {
																				const input =
																					e.target as HTMLInputElement;
																				input.select();
																			}}
																			onBlur={(e) => {
																				if (
																					field.value &&
																					field.value.length === 1
																				) {
																					const formattedValue = `0${field.value}`;
																					field.onChange({
																						...e,
																						target: {
																							...e.target,
																							value: formattedValue,
																						},
																					});
																				}
																			}}
																			onChange={(e) => {
																				hourSlotInputValidation(e, field);
																			}}
																		/>
																	</div>
																</FormItem>
															)}
														/>

														<div className='flex flex-col justify-center items-center gap-1.5 mx-3'>
															<div className='bg-white rounded-full h-[4px] aspect-square'></div>
															<div className='bg-white rounded-full h-[4px] aspect-square'></div>
														</div>

														{/* minutes */}
														<FormField
															control={form.control}
															name='minute'
															render={({ field }) => (
																<FormItem>
																	<div className=''>
																		{/* minutes */}
																		<AddSlotInput
																			id='minute-input'
																			{...field}
																			autoComplete='off'
																			inputMode='numeric'
																			placeholder={`${twoDigitDate(
																				new Date().getMinutes()
																			)}`}
																			onKeyDownCapture={(e) => {
																				if (
																					document.activeElement === e.target &&
																					e.key === "ArrowLeft"
																				) {
																					const targetElement =
																						document.getElementById(
																							"hour-input"
																						);
																					if (targetElement) {
																						targetElement.focus();
																						e.preventDefault();
																					}
																				} else if (
																					document.activeElement === e.target &&
																					e.key === "ArrowRight"
																				) {
																					const targetElement =
																						document.getElementById(
																							"meridien-button"
																						);
																					if (targetElement) {
																						targetElement.focus();
																						e.preventDefault();
																					}
																				}
																			}}
																			maxLength={2}
																			value={field.value}
																			onClick={(e) => {
																				const input =
																					e.target as HTMLInputElement;
																				input.select();
																			}}
																			onFocus={(e) => {
																				const input =
																					e.target as HTMLInputElement;
																				input.select();
																			}}
																			onBlur={(e) => {
																				// When the field loses focus, format single digits with leading zero
																				if (
																					field.value &&
																					field.value.length === 1
																				) {
																					const formattedValue = `0${field.value}`;
																					field.onChange({
																						...e,
																						target: {
																							...e.target,
																							value: formattedValue,
																						},
																					});
																				}
																			}}
																			onChange={(e) => {
																				minuteSlotInputValidation(e, field);
																			}}
																		/>
																	</div>
																</FormItem>
															)}
														/>

														{/* meridiem */}
														<div className='ml-6'>
															<button
																type='button'
																id='meridien-button'
																className={cn(
																	"border border-zinc-800 h-[48px] w-[60px] rounded-[8px]"
																)}
																onClick={() => {
																	if (formMeridien === null) {
																		setFormMeridien(
																			new Date().getHours() > 11
																				? MeridiemEnum.PM
																				: MeridiemEnum.AM
																		);
																	} else if (formMeridien === MeridiemEnum.AM) {
																		setFormMeridien(MeridiemEnum.PM);
																	} else if (formMeridien === MeridiemEnum.PM) {
																		setFormMeridien(MeridiemEnum.AM);
																	}
																}}
																onKeyDownCapture={(e) => {
																	if (
																		document.activeElement === e.target &&
																		e.key === "ArrowUp"
																	) {
																		setFormMeridien(MeridiemEnum.AM);
																	} else if (
																		document.activeElement === e.target &&
																		e.key === "ArrowDown"
																	) {
																		setFormMeridien(MeridiemEnum.PM);
																	} else if (
																		document.activeElement === e.target &&
																		e.key === "ArrowLeft"
																	) {
																		const targetElement =
																			document.getElementById("minute-input");
																		if (targetElement) {
																			targetElement.focus();
																		}
																	} else if (
																		document.activeElement === e.target &&
																		e.key === "ArrowRight"
																	) {
																		const targetElement =
																			document.getElementById(
																				"add-slot-button"
																			);
																		if (targetElement) {
																			targetElement.focus();
																		}
																	}
																}}
															>
																<div>
																	<AnimatePresence>
																		{formMeridien === null ? (
																			<motion.div
																				initial={{ opacity: 0 }}
																				animate={{ opacity: 1 }}
																				exit={{ opacity: 0 }}
																				transition={{
																					duration: 0.3,
																					ease: "easeInOut",
																				}}
																			>
																				<p className='text-[20px] font-mona text-zinc-700 font-light tracking-wide'>
																					{new Date().getHours() > 11
																						? "PM"
																						: "AM"}
																				</p>
																			</motion.div>
																		) : formMeridien === MeridiemEnum.AM ? (
																			<motion.div
																				initial={{ opacity: 0 }}
																				animate={{ opacity: 1 }}
																				exit={{ opacity: 0 }}
																				transition={{
																					duration: 0.3,
																					ease: "easeInOut",
																				}}
																			>
																				<p className='text-[20px] font-mona text-white font-light tracking-wide'>
																					AM
																				</p>
																			</motion.div>
																		) : (
																			formMeridien === MeridiemEnum.PM && (
																				<motion.div
																					initial={{ opacity: 0 }}
																					animate={{ opacity: 1 }}
																					exit={{ opacity: 0 }}
																					transition={{
																						duration: 0.3,
																						ease: "easeInOut",
																					}}
																				>
																					<p className='text-[20px] font-mona text-white font-light tracking-wide'>
																						PM
																					</p>
																				</motion.div>
																			)
																		)}
																	</AnimatePresence>
																</div>
															</button>
														</div>
													</div>

													{/* add button */}
													<div className='w-full flex justify-end'>
														<Button
															id='add-slot-button'
															onClick={() => {
																addSubmitedSlot(form.getValues());
															}}
															type='button'
															variant={"dcOutline"}
															className={cn(
																"py-2 px-8",
																"active:border-zinc-600 focus:ring-1 focus:ring-white"
															)}
															onKeyDownCapture={(e) => {
																if (
																	document.activeElement === e.target &&
																	e.key === "ArrowLeft"
																) {
																	const targetElement =
																		document.getElementById("meridien-button");
																	if (targetElement) {
																		targetElement.focus();
																	}
																}
															}}
														>
															<p className='b-text text-white'>Add</p>
														</Button>
													</div>
												</div>
											</form>
										</Form>

										{/* slot length message */}
										<div className='flex justify-between items-center gap-3 py-4'>
											<div className='flex gap-3 items-center'>
												<Info className='text-zinc-700 size-[16px]' />
												<div className='flex gap-2'>
													<p className='x-text'>
														Active slot length: {slotLength} mins.
													</p>
													<button
														type='button'
														onClick={() => {
															setTab("Slot length");
															setShowTab(true);
														}}
														className='flex'
													>
														<p
															className={cn(
																"x-text underline decoration-zinc-700 underline-offset-4 hover:text-white hover:decoration-white",
																"transition-colors duration-300 ease-in-out"
															)}
														>
															Edit.
														</p>
													</button>
												</div>
											</div>
											<p className='x-text'>All times in IST.</p>
										</div>
									</div>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>
			</div>

			{/* options */}
			<div className='mt-12'>
				<div className='w-full flex justify-between border-b border-b-zinc-800 '>
					<button
						onClick={() => {
							setShowOptions((prev) => (prev = !prev));
						}}
						className='flex w-full justify-between pb-3'
					>
						<div className='flex'>
							<p
								className={cn(
									"b-text",
									showOptions === true
										? "text-white"
										: "text-zinc-500 hover:text-white",
									"transition-colors duration-300 ease-in-out"
								)}
							>
								Options
							</p>
						</div>

						<div>
							<ChevronDown
								className={cn(
									"dc-icon opacity-50 hover:opacity-100",
									showOptions && "rotate-180",
									"transition-all duration-300 ease-in-out",
									"translate-y-1"
								)}
							/>
						</div>
					</button>
				</div>

				<div className='overflow-hidden'>
					<AnimatePresence>
						{showOptions && (
							<motion.div
								initial={{ height: 0 }}
								animate={{ height: "auto" }}
								exit={{ height: 0 }}
								transition={{ duration: 0.3, ease: "easeInOut" }}
								className=''
							>
								<div className=''>
									<div className='pt-5'>
										<p className='s-text'>Apply to entire week?</p>
										<div className='mt-4 gap-6 flex justify-between'>
											<button
												onClick={() => {
													setApplyType(ScheduleApplyType.singleDay);
												}}
												className={cn(
													"flex w-1/2 border rounded-[8px] group/sdb",
													"py-4 ",
													applyType === ScheduleApplyType.singleDay
														? "border-zinc-700"
														: "border-zinc-900 hover:border-zinc-700",
													"transition-colors duration-300 ease-in-out"
												)}
											>
												<p
													className={cn(
														"w-full text-[16px] tracking-wide font-mona text-center",
														applyType === ScheduleApplyType.singleDay
															? "text-white"
															: "text-zinc-500 group-hover/sdb:text-white",
														"transition-colors duration-300 ease-in-out"
													)}
												>
													This day
												</p>
											</button>
											<button
												onClick={() => {
													setApplyType(ScheduleApplyType.entireWeek);
												}}
												className={cn(
													"flex w-1/2 border rounded-[8px] group/ewb",
													"py-4 ",
													applyType === ScheduleApplyType.entireWeek
														? "border-zinc-700"
														: "border-zinc-900 hover:border-zinc-700",
													"transition-colors duration-300 ease-in-out"
												)}
											>
												<p
													className={cn(
														"w-full text-[16px] tracking-wide font-mona text-center",
														applyType === ScheduleApplyType.entireWeek
															? "text-white"
															: "text-zinc-600 group-hover/ewb:text-white",
														"transition-colors duration-300 ease-in-out"
													)}
												>
													Entire week
												</p>
											</button>
										</div>
									</div>
									<div className='pt-8'>
										<p className='s-text'>Want to save but not make live?</p>
										<div className='mt-4 gap-6 flex justify-between'>
											<button
												onClick={() => {
													setSaveType(ScheduleSaveType.saveLive);
												}}
												className={cn(
													"flex w-1/2 border rounded-[8px] group/sdb",
													"py-4 ",
													saveType === ScheduleSaveType.saveLive
														? "border-zinc-700"
														: "border-zinc-900 hover:border-zinc-700",
													"transition-colors duration-300 ease-in-out"
												)}
											>
												<p
													className={cn(
														"w-full text-[16px] tracking-wide font-mona text-center",
														saveType === ScheduleSaveType.saveLive
															? "text-white"
															: "text-zinc-600 group-hover/sdb:text-white",
														"transition-colors duration-300 ease-in-out"
													)}
												>
													Make live
												</p>
											</button>
											<button
												onClick={() => {
													setSaveType(ScheduleSaveType.savePause);
												}}
												className={cn(
													"flex w-1/2 border rounded-[8px] group/ewb",
													"py-4 ",
													saveType === ScheduleSaveType.savePause
														? "border-zinc-700"
														: "border-zinc-900 hover:border-zinc-700",
													"transition-colors duration-300 ease-in-out"
												)}
											>
												<p
													className={cn(
														"w-full text-[16px] tracking-wide font-mona text-center",
														saveType === ScheduleSaveType.savePause
															? "text-white"
															: "text-zinc-600 group-hover/ewb:text-white",
														"transition-colors duration-300 ease-in-out"
													)}
												>
													Save & pause
												</p>
											</button>
										</div>
									</div>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* save button */}
			<div className='mt-12'>
				<button
					disabled={
						isScheduleDirty === false ||
						isPending === true ||
						isRefetching === true ||
						offDaysApiPending === true
					}
					type='button'
					onClick={() => {
						saveSchedule();
					}}
					className={cn(
						"w-full flex justify-center items-center border rounded-[8px] py-4",
						"disabled:cursor-not-allowed",
						isScheduleDirty === true ? "border-white" : "border-zinc-800",
						"bg-black",
						"text-[16px] font-mona tracking-wide text-center whitespace-nowrap font-medium",
						isScheduleDirty === true ||
							isPending === true ||
							isRefetching === true
							? "hover:bg-white hover:text-black text-white"
							: "text-zinc-600",
						"transition-colors duration-300 ease-in-out"
					)}
				>
					{isScheduleDirty === false && <span>Save changes</span>}
					{isScheduleDirty === true && (
						<span>
							{saveType === ScheduleSaveType.saveLive
								? "Save & make live"
								: "Save & pause"}
						</span>
					)}
					<AnimatePresence>
						{uploadPending === true && (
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
				</button>

				<div className='mt-5 flex items-center justify-center'>
					{isScheduleDirty === true && (
						<div className=' s-text text-center'>
							{applyType === ScheduleApplyType.singleDay
								? "Apply to this day"
								: "Apply to entire week"}
							{saveType === ScheduleSaveType.saveLive
								? " and make live."
								: ", save and pause."}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default ScheduleSetter;

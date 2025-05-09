"use client";
import { useScheduleQuickActionsModal } from "@/hooks/schedule/use-schedule-qu-act-modal";
import { cn } from "@/lib/utils";
import { useCheckIsSafeToDelete } from "@/mutations/schedule-feature/use-check-safe-to-delete";
import { useCleanScheduleByDate } from "@/mutations/schedule-feature/use-clean-schedule-by-date";
import { useGetSchedules } from "@/mutations/schedule-feature/use-getSchedule";
import { useMakeScheduleLive } from "@/mutations/schedule-feature/use-make-schedule-live";
import { usePauseSchedule } from "@/mutations/schedule-feature/use-pause-schedule";
import { motion, AnimatePresence } from "framer-motion";
import { Circle, Loader, MinusCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface QuickActionsProps {
	workDates: string[];
}

const UpcomingScheduleQuickActions = ({ workDates }: QuickActionsProps) => {
	const { data, isPending } = useGetSchedules({ workDates });

	const { setShowModal } = useScheduleQuickActionsModal();

	return (
		<div className='h-full w-full'>
			<div className='flex flex-col gap-3 justify-normal items-start'>
				{data?.weekLive.value === true ? (
					<div className='flex'>
						<button
							onClick={() => {
								setShowModal("pause");
							}}
							className='flex items-center text-zinc-500 hover:text-white gap-3 cursor-pointer group/db'
						>
							<Circle className='size-[16px] translate-y-[1px] text-yellow-500' />
							<p className='font-mona tracking-wide'>Pause this entire week</p>
						</button>
					</div>
				) : (
					data?.weekLive.value === false && (
						<div className='flex'>
							<button
								onClick={() => {
									setShowModal("live");
								}}
								className='flex items-center text-zinc-500 hover:text-white gap-3 cursor-pointer group/db'
							>
								<Circle className='size-[16px] translate-y-[1px] text-green-600' />
								<p className='font-mona tracking-wide'>
									Make live this entire week
								</p>
							</button>
						</div>
					)
				)}
				<div className='flex'>
					<button
						onClick={() => {
							setShowModal("delete");
						}}
						className='flex items-center text-zinc-500 hover:text-white gap-3 cursor-pointer group/db'
					>
						<Circle className='size-[16px] translate-y-[1px] text-red-500' />
						<p className='font-mona tracking-wide'>Delete this entire week</p>
					</button>
				</div>
			</div>
			<Background />
			<Modal workDates={workDates} />
		</div>
	);
};

export default UpcomingScheduleQuickActions;

const Background = () => {
	const { showModal, setShowModal } = useScheduleQuickActionsModal();

	const exit = () => {
		setShowModal(null);
	};

	return (
		<AnimatePresence>
			{showModal !== null && (
				<motion.div
					onClick={() => {
						exit();
					}}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className='fixed z-[888] top-0 left-0 h-screen w-screen bg-black/85'
				/>
			)}
		</AnimatePresence>
	);
};

const Modal = ({ workDates }: QuickActionsProps) => {
	const { showModal, setShowModal } = useScheduleQuickActionsModal();

	const { mutate: cleanSchedule, isPending: isCleaning } =
		useCleanScheduleByDate();
	const { mutate: checkAppointments, isPending: isChecking } =
		useCheckIsSafeToDelete();
	const { mutate: pauseSchedule, isPending: isPausing } = usePauseSchedule();
	const { mutate: makeScheduleLive, isPending: isMakingLive } =
		useMakeScheduleLive();

	const callRefresh = () => {
		window.location.reload();
	};

	const exit = () => {
		setShowModal(null);
	};

	const handleDelete = () => {
		checkAppointments(
			{ json: { dates: workDates } },
			{
				onSuccess: (res) => {
					const isSafeToDelete = res.data.value;
					if (isSafeToDelete === true) {
						cleanSchedule(
							{ json: { dates: workDates } },
							{
								onSuccess: () => {
									toast.success("Schedule has been deleted successfully!.", {
										richColors: true,
									});
									callRefresh();
								},
								onError: (error: any) => {
									toast.error("Something went wrong while deleting schedule.", {
										richColors: true,
										description: error.message,
									});
								},
							}
						);
					} else if (isSafeToDelete === false) {
						toast.warning("One or more slots have already been booked.", {
							description: "Please re-schedule those appointments first.",
							richColors: true,
						});
					} else if (isSafeToDelete === undefined) {
						toast.error("Something went wrong.", {
							description:
								"Please try again. If issue persists, ask for support.",
							richColors: true,
						});
					}
				},
				onError: (error: any) => {
					toast.error("Something went wrong while checking for booked slots.", {
						richColors: true,
						description: error.message,
					});
				},
			}
		);
	};

	const handlePause = () => {
		pauseSchedule(
			{ json: { dates: workDates } },
			{
				onSuccess: () => {
					toast.success("Schedule has been paused.", {
						richColors: true,
					});
					callRefresh();
				},
				onError: (error: any) => {
					toast.error("Something went wrong.", {
						richColors: true,
						description: error.message,
					});
				},
			}
		);
	};

	const handleMakeLive = () => {
		makeScheduleLive(
			{ json: { dates: workDates } },
			{
				onSuccess: () => {
					toast.success("Schedule is now live.", {
						richColors: true,
					});
					callRefresh();
				},
				onError: (error: any) => {
					toast.error("Something went wrong.", {
						richColors: true,
						description: error.message,
					});
				},
			}
		);
	};

	return (
		<AnimatePresence>
			{showModal !== null && (
				<motion.div
					initial={{ scale: 0.9, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					exit={{ scale: 0.9, opacity: 0 }}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className='fixed z-[999] top-0 left-0 h-full w-full pointer-events-none flex justify-center items-center'
				>
					{showModal === "delete" && (
						<div className='pointer-events-auto dc-container max-w-[760px] md:min-w-[700px] min-w-[360px] bg-zinc-950 relative z-[999]'>
							<div className='dc-header '>
								<div className='dc-icon-div'>
									<Circle className='size-[20px] translate-y-[1px] text-red-500' />
									<p className='dc-title'>Delete schedule</p>
								</div>
								<div className=''>
									<button
										onClick={exit}
										className='group/closeD'
									>
										<div className='flex items-center gap-2'>
											<p
												className={cn(
													"b-text text-zinc-600 group-hover/closeD:text-white",
													"transition-all duration-200 ease-in-out"
												)}
											>
												close
											</p>
											<MinusCircle
												className={cn(
													"stroke-1 text-zinc-600 size-[16px] translate-y-[1px] group-hover/closeD:text-white",
													"transition-all duration-200 ease-in-out"
												)}
											/>
										</div>
									</button>
								</div>
							</div>

							<div className='dc-content-div'>
								<p className='text-[16px] font-mona tracking-wide text-white'>
									Sure you want to delete this entire week's schedule?
								</p>
								<p className='s-text max-w-[560px] mt-3'>
									This action cannot be undone. This will permanantly delete the
									concerned schedule.
								</p>

								<div className='flex mt-12 gap-3'>
									<button
										onClick={() => {
											handleDelete();
										}}
										className='hover:bg-red-800 bg-red-700 rounded-full flex transition-colors duration-300 ease-in-out justify-center items-center'
									>
										<div className='flex justify-center items-center px-6 py-2 font-mona text-[16px] tracking-wide transition-colors duration-300 ease-in-out text-white/90 hover:text-white hover:'>
											<p>
												{isChecking === false &&
													isCleaning === false &&
													"Confirm & delete"}
												{isChecking === true && "Checking for bookings"}
												{isCleaning === true && "Deleting schedule"}
											</p>
											<AnimatePresence>
												{(isChecking === true || isCleaning === true) && (
													<motion.div
														initial={{ width: 0, opacity: 0 }}
														animate={{ width: "auto", opacity: 1 }}
														exit={{ width: 0, opacity: 0 }}
														transition={{
															duration: 0.3,
															ease: "easeInOut",
														}}
														className=''
													>
														<Loader className='inline stroke-1 dc-icon animate-spin' />
													</motion.div>
												)}
											</AnimatePresence>
										</div>
									</button>
									<button
										onClick={() => {
											exit();
										}}
										className='border hover:border-white border-zinc-800 rounded-full flex justify-center items-center transition-colors duration-300 ease-in-out'
									>
										<p className='b-text text-zinc-500 px-6 py-2 hover:text-white transition-colors duration-300 ease-in-out'>
											Oops, nevermind!
										</p>
									</button>
								</div>
							</div>
						</div>
					)}
					{showModal === "live" && (
						<div className='pointer-events-auto dc-container max-w-[760px] md:min-w-[700px] min-w-[360px] bg-zinc-950 relative z-[999]'>
							<div className='dc-header '>
								<div className='dc-icon-div'>
									<Circle className='size-[20px] translate-y-[1px] text-green-600' />
									<p className='dc-title'>Make schedule live</p>
								</div>
								<div className=''>
									<button
										onClick={exit}
										className='group/closeD'
									>
										<div className='flex items-center gap-2'>
											<p
												className={cn(
													"b-text text-zinc-600 group-hover/closeD:text-white",
													"transition-all duration-200 ease-in-out"
												)}
											>
												close
											</p>
											<MinusCircle
												className={cn(
													"stroke-1 text-zinc-600 size-[16px] translate-y-[1px] group-hover/closeD:text-white",
													"transition-all duration-200 ease-in-out"
												)}
											/>
										</div>
									</button>
								</div>
							</div>

							<div className='dc-content-div'>
								<p className='text-[16px] font-mona tracking-wide text-white'>
									Make this entire week's schedule live?
								</p>
								<p className='s-text max-w-[560px] mt-3'>
									This will mean these slots are ready for booking. You can
									pause them later if you want.
								</p>

								<div className='flex mt-12 gap-3'>
									<button
										onClick={() => {
											handleMakeLive();
										}}
										className='hover:bg-green-950 bg-green-800 rounded-full flex transition-colors duration-300 ease-in-out justify-center items-center'
									>
										<div className='flex justify-center items-center px-6 py-2 font-mona text-[16px] tracking-wide transition-colors duration-300 ease-in-out text-white/90 hover:text-white hover:'>
											<p>
												{isMakingLive === false && "Make live"}
												{isMakingLive === true && "Making live"}
											</p>
											<AnimatePresence>
												{isMakingLive === true && (
													<motion.div
														initial={{ width: 0, opacity: 0 }}
														animate={{ width: "auto", opacity: 1 }}
														exit={{ width: 0, opacity: 0 }}
														transition={{
															duration: 0.3,
															ease: "easeInOut",
														}}
														className=''
													>
														<Loader className='inline stroke-1 dc-icon animate-spin' />
													</motion.div>
												)}
											</AnimatePresence>
										</div>
									</button>
									<button
										onClick={() => {
											exit();
										}}
										className='border hover:border-white border-zinc-800 rounded-full flex justify-center items-center transition-colors duration-300 ease-in-out'
									>
										<p className='b-text text-zinc-500 px-6 py-2 hover:text-white transition-colors duration-300 ease-in-out'>
											Oops, nevermind!
										</p>
									</button>
								</div>
							</div>
						</div>
					)}
					{showModal === "pause" && (
						<div className='pointer-events-auto dc-container max-w-[760px] md:min-w-[700px] min-w-[360px] bg-zinc-950 relative z-[999]'>
							<div className='dc-header '>
								<div className='dc-icon-div'>
									<Circle className='size-[20px] translate-y-[1px] text-yellow-500' />
									<p className='dc-title'>Pause schedule</p>
								</div>
								<div className=''>
									<button
										onClick={exit}
										className='group/closeD'
									>
										<div className='flex items-center gap-2'>
											<p
												className={cn(
													"b-text text-zinc-600 group-hover/closeD:text-white",
													"transition-all duration-200 ease-in-out"
												)}
											>
												close
											</p>
											<MinusCircle
												className={cn(
													"stroke-1 text-zinc-600 size-[16px] translate-y-[1px] group-hover/closeD:text-white",
													"transition-all duration-200 ease-in-out"
												)}
											/>
										</div>
									</button>
								</div>
							</div>

							<div className='dc-content-div'>
								<p className='text-[16px] font-mona tracking-wide text-white'>
									Sure you want to pause this entire week's schedule?
								</p>
								<p className='s-text max-w-[560px] mt-3'>
									This will mean no one can book the schedule anymore, except
									already booked slots. You can make the schedule live again
									anytime.
								</p>

								<div className='flex mt-12 gap-3'>
									<button
										onClick={() => {
											handlePause();
										}}
										className='hover:bg-yellow-700 bg-yellow-600 rounded-full flex transition-colors duration-300 ease-in-out justify-center items-center'
									>
										<div className='flex justify-center items-center px-6 py-2 font-mona text-[16px] tracking-wide transition-colors duration-300 ease-in-out text-white'>
											<p>
												{isPausing === false && "Confirm & pause"}
												{isPausing === true && "Pausing slots"}
											</p>
											<AnimatePresence>
												{isPausing === true && (
													<motion.div
														initial={{ width: 0, opacity: 0 }}
														animate={{ width: "auto", opacity: 1 }}
														exit={{ width: 0, opacity: 0 }}
														transition={{
															duration: 0.3,
															ease: "easeInOut",
														}}
														className=''
													>
														<Loader className='inline stroke-1 dc-icon animate-spin' />
													</motion.div>
												)}
											</AnimatePresence>
										</div>
									</button>
									<button
										onClick={() => {
											exit();
										}}
										className='border hover:border-white border-zinc-800 rounded-full flex justify-center items-center transition-colors duration-300 ease-in-out'
									>
										<p className='b-text text-zinc-500 px-6 py-2 hover:text-white transition-colors duration-300 ease-in-out'>
											Oops, nevermind!
										</p>
									</button>
								</div>
							</div>
						</div>
					)}
				</motion.div>
			)}
		</AnimatePresence>
	);
};

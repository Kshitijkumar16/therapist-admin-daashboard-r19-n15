import { images } from "@/constants";
import {
	cn,
	getTotalSlotsInfo,
	setupEfficientTimeAgoUpdates,
	timeAgoString,
} from "@/lib/utils";
import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { useEffect } from "react";
import { SlotType } from "@/types";
import { useGetSlotLength } from "@/mutations/schedule-feature/use-getSlotLength";

interface ModifyScheduleStatsProps {
	slotsArr: SlotType[] | undefined;
	slotNumbers: { total: number; booked: number; available: number };
	lastUpdated:
		| {
				userName: string | undefined;
				userId: string | undefined;
				time: string | undefined;
		  }
		| undefined;
	dayLive: { value: boolean | undefined } | undefined;
	madeLiveOn: { value: string | undefined } | undefined;
}

const ModifyScheduleStats = ({
	lastUpdated,
	slotsArr,
	dayLive,
	madeLiveOn,
	slotNumbers,
}: ModifyScheduleStatsProps) => {
	useEffect(() => {
		const cleanup = setupEfficientTimeAgoUpdates();
		return cleanup;
	}, []);

	const { data: slotLength, isPending: slotLengthPending } = useGetSlotLength();

	return (
		<div className='w-full'>
			{/* {dayLive && dayLive.value === undefined ? (
				<p className='s-text text-white'>Not made live yet.</p>
			) : dayLive && dayLive.value !== undefined && dayLive.value === false ? (
				<p className='s-text text-white'>This schedule is paused.</p>
			) : (
				madeLiveOn &&
				dayLive &&
				madeLiveOn.value !== undefined &&
				dayLive.value === true && (
					<p className='s-text'>Made live on {madeLiveOn.value}</p>
				)
			)} */}

			<div className=''>
				{slotLengthPending === true ? (
					<Skeleton className='h-[16px] rounded-[4px]' />
				) : (
					<p className='s-text'>{`Slot length: ${slotLength?.slotDoc.value} minutes.`}</p>
				)}
			</div>

			<div className='mt-1'>
				<div className='flex items-center'>
					{lastUpdated && lastUpdated.userName === undefined ? (
						<p className='s-text'>No schedule for this day yet.</p>
					) : lastUpdated &&
					  lastUpdated.userName !== undefined &&
					  lastUpdated &&
					  lastUpdated.userName === "" ? (
						<p className='s-text'>
							Cannot find the person who updated this last.
						</p>
					) : (
						lastUpdated &&
						lastUpdated.userName !== undefined &&
						lastUpdated &&
						lastUpdated.userName !== "" && (
							<p className='s-text'>
								Edited {timeAgoString(lastUpdated.time!)} by{" "}
								<span className='underline decoration-zinc-800 underline-offset-4'>
									{lastUpdated.userName}
								</span>
							</p>
						)
					)}
				</div>

				{/* <div className='flex gap-6 mt-3'>
					<p className='s-text'>Slots info:</p>
					<div className='flex gap-2 items-center'>
						<div className='rounded-xl h-2 bg-sky-400 aspect-square' />
						<p className='s-text text-white'>Total slots:</p>
						<p className='b-text text-white'>{slotNumbers.total}</p>
					</div>
					<div className='flex gap-2 items-center'>
						<div className='rounded-xl h-2 bg-yellow-500 aspect-square' />
						<p className='s-text text-white'>Booked: </p>
						<p className='b-text text-white'>{slotNumbers.booked}</p>
					</div>
					<div className='flex gap-2 items-center'>
						<div className='rounded-xl h-2 bg-green-600 aspect-square' />
						<p className='s-text text-white'>Available: </p>
						<p className='b-text text-white'>{slotNumbers.available}</p>
					</div>
				</div> */}
			</div>
		</div>
	);
};

export default ModifyScheduleStats;

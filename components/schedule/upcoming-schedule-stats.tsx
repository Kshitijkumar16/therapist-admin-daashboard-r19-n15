import { images } from "@/constants";
import {
	cn,
	getTotalSlotsInfo,
	setupEfficientTimeAgoUpdates,
	timeAgoString,
} from "@/lib/utils";
import { useGetSchedules } from "@/mutations/schedule-feature/use-getSchedule";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { useEffect } from "react";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";

interface UpcomingScheduleStatsProps {
	workDates: string[];
}

const UpcomingScheduleStats = ({ workDates }: UpcomingScheduleStatsProps) => {
	const { data, isPending } = useGetSchedules({ workDates });

	useEffect(() => {
		const cleanup = setupEfficientTimeAgoUpdates();
		return cleanup;
	}, []);

	const { data: user, isPending: userPending } = useCurrent();
	const userName: { value: string | undefined } = { value: undefined };

	useEffect(() => {
		if (userPending == false) {
			userName.value = user?.name;
		}
	}, [userPending]);

	return (
		<div className='w-full'>
			<div className=''>
				{/* {isPending === true ? (
					<Skeleton className='h-[16px] rounded-[8px] w-[160px] mb-3' />
				) : data?.weekLive.value === undefined ? (
					<p className='b-text text-white'>Not made live yet.</p>
				) : data?.weekLive.value !== undefined &&
				  data?.weekLive.value === false ? (
					<p className='b-text text-white'>This schedule is paused.</p>
				) : (
					data?.weekLive.value !== undefined &&
					data.weekLive.value === true && (
						<p className='s-text'>Made live on {data.weekMadeLiveOn.value}</p>
					)
				)} */}

				<div className='flex items-center mt-1'>
					{isPending === true ? (
						<Skeleton className='w-[280px] h-[16px] rounded-[8px] mb-3' />
					) : userName.value === undefined ? (
						<p className='s-text'>Schedule never updated yet,</p>
					) : userName.value !== undefined && userName.value === "" ? (
						<p className='s-text'>
							Cannot find the person who updated this last.
						</p>
					) : (
						userName.value !== undefined &&
						userName.value !== "" && (
							<p className='s-text'>
								Edited {timeAgoString(data?.lastUpdated.time!)} by{" "}
								<span className='underline decoration-zinc-800 underline-offset-4'>
									{userName.value}
								</span>
							</p>
						)
					)}
				</div>

				<p className='s-text mt-6'>This week's stats.</p>
				<div className='flex gap-4 mt-3'>
					<div className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'>
						<div className='rounded-xl h-2 bg-sky-400 aspect-square' />
						<p className='s-text text-white'>Total slots:</p>
						<p className='b-text text-white'>{data?.slotNumbers.total}</p>
					</div>
					<div className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'>
						<div className='rounded-xl h-2 bg-yellow-500 aspect-square' />
						<p className='s-text text-white'>Booked: </p>
						<p className='b-text text-white'>{data?.slotNumbers.booked}</p>
					</div>
					<div className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'>
						<div className='rounded-xl h-2 bg-green-600 aspect-square' />
						<p className='s-text text-white'>Available: </p>
						<p className='b-text text-white'>{data?.slotNumbers.available}</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default UpcomingScheduleStats;

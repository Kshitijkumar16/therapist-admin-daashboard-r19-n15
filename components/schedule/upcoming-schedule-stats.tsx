import { images } from "@/constants";
import { cn } from "@/lib/utils";
import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import Image from "next/image";

interface UpcomingScheduleStatsProps {
	workDates: string[];
}

const UpcomingScheduleStats = ({ workDates }: UpcomingScheduleStatsProps) => {
	const { data, isPending } = useGetSchedule({ workDates });

	return (
		<div className='w-full'>
			<div className=''>
				<p className='b-text text-white'>Made live on 8th March.</p>
				<div className='flex items-center mt-1'>
					<p className='s-text'>Edited today 14:35 by</p>
					<div className='flex items-center ml-2 gap-2'>
						<Image
							src={images.kshitij}
							alt=''
							className='h-[20px] w-[20px] rounded-full'
						/>
						<p className='s-text underline decoration-zinc-800 underline-offset-4'>
							Kshitijkumar P
						</p>
					</div>
				</div>

				<p className='b-text text-white mt-6'>This week's schedule stats.</p>
				<div className='flex gap-4 mt-3'>
					<div className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'>
						<div className='rounded-xl h-2 bg-sky-400 aspect-square' />
						<p className='s-text text-white'>Total slots: </p>
						<p className='b-text text-white'>{"15"}</p>
					</div>
					<div className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'>
						<div className='rounded-xl h-2 bg-yellow-500 aspect-square' />
						<p className='s-text text-white'>Booked: </p>
						<p className='b-text text-white'>{"0"}</p>
					</div>
					<div className='flex items-center gap-3 sub-container px-4 py-2 rounded-[8px]'>
						<div className='rounded-xl h-2 bg-green-600 aspect-square' />
						<p className='s-text text-white'>Available: </p>
						<p className='b-text text-white'>{"15"}</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default UpcomingScheduleStats;

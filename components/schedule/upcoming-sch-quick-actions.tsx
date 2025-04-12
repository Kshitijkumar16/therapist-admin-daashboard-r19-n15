"use client";
import { useGetSchedules } from "@/mutations/schedule-feature/use-getSchedule";
import { Circle } from "lucide-react";

interface QuickActionsProps {
	workDates: string[];
}

const UpcomingScheduleQuickActions = ({ workDates }: QuickActionsProps) => {
	const { data, isPending } = useGetSchedules({ workDates });

	return (
		<div className='h-full w-full'>
			<div className='flex flex-col gap-3 justify-normal items-start'>
				{data?.weekLive.value === true ? (
					<div className='flex'>
						<button className='flex items-center text-zinc-500 hover:text-white gap-3 group/db'>
							<Circle className='size-[16px] translate-y-[1px] text-yellow-500' />
							<p className='font-mona tracking-wide'>Pause this entire week</p>
						</button>
					</div>
				) : (
					data?.weekLive.value === false && (
						<div className='flex'>
							<button className='flex items-center text-zinc-500 hover:text-white gap-3 group/db'>
								<Circle className='size-[16px] translate-y-[1px] text-yellow-500' />
								<p className='font-mona tracking-wide'>
									Make live this entire week
								</p>
							</button>
						</div>
					)
				)}
				<div className='flex'>
					<button className='flex items-center text-zinc-500 hover:text-white gap-3 group/db'>
						<Circle className='size-[16px] translate-y-[1px] text-red-500' />
						<p className='font-mona tracking-wide'>Delete this entire week</p>
					</button>
				</div>
			</div>
		</div>
	);
};

export default UpcomingScheduleQuickActions;

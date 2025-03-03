"use client";

import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import { ScheduleType } from "@/types";

interface IsScheduleLiveProps {
	workDates: string[];
}

const IsScheduleLive = ({ workDates }: IsScheduleLiveProps) => {
	const { data, isPending } = useGetSchedule({ workDates });

	return (
		<div className=''>
			<div className='sub-container flex items-center gap-3 px-4 py-1.5 rounded-[8px]'>
				<div className='bg-red-600 animate-pulse rounded-full h-2 aspect-square translate-y-[1px]' />
				<p className='s-text'>This schedule is live</p>
			</div>
		</div>
	);
};

export default IsScheduleLive;

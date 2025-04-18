"use client";

import { useGetSchedules } from "@/mutations/schedule-feature/use-getSchedule";
import { ScheduleArrayType } from "@/types";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { cn } from "@/lib/utils";

interface IsScheduleLiveProps {
	workDates: string[];
}

const IsScheduleLive = ({ workDates }: IsScheduleLiveProps) => {
	const { data, isPending } = useGetSchedules({ workDates });

	return (
		<div className=''>
			{isPending === false ? (
				<div className='sub-container flex items-center gap-3 px-4 py-1.5 rounded-[8px]'>
					<div
						className={cn(
							"rounded-full h-2 aspect-square translate-y-[1px]",
							data?.weekLive.value === true
								? "bg-red-600 animate-pulse"
								: data?.weekLive.value === false
								? "bg-yellow-500"
								: data?.weekLive.value === undefined && "bg-zinc-500"
						)}
					/>
					{data?.weekLive.value === true ? (
						<p className='s-text'>Schedule is live</p>
					) : data?.weekLive.value === false ? (
						<p className='s-text'>Schedule is paused</p>
					) : (
						data?.weekLive.value === undefined && (
							<p className='s-text'>No live schedule</p>
						)
					)}
				</div>
			) : (
				<Skeleton className='h-[34px] mb-1 w-[160px] rounded-[8px]' />
			)}
		</div>
	);
};

export default IsScheduleLive;

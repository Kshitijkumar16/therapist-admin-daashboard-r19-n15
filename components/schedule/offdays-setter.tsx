"use client";

import { useGetOffdays } from "@/mutations/schedule-feature/use-getOffDays";
import { Skeleton } from "../ui/skeleton";
import { PlusCircle } from "lucide-react";
import { cn, getLongDayFromShort, getLongDayName } from "@/lib/utils";
import { ScheduleWeek } from "@/constants/dashboard-index";
import { LongDayType, ShortDayType } from "@/types";

const OffdaysSetter = () => {
	const { data: offDaysData, isPending } = useGetOffdays();

	const isDayOff = (day: ShortDayType) => {
		// Make sure offDaysData and documents exist before checking
		if (
			!offDaysData ||
			!offDaysData.documents ||
			!Array.isArray(offDaysData.documents)
		) {
			return false;
		}

		// Check if the day exists in the documents array
		// Normalizing both strings for case insensitive comparison
		return offDaysData.documents.some(
			(offDay) => offDay.day.toLowerCase() === String(day.toLowerCase())
		);
	};

	return (
		<div className='w-full'>
			<div className='flex justify-between items-center'>
				<div className=''>
					<p className='b-text text-white'>Your current week structure.</p>
					<p className='s-text mt-1'>
						Make sure to delete any upcoming schedule before changing this.
					</p>
				</div>
				<div className=''>
					<button
						disabled={isPending === true}
						className={cn(
							"disabled:opacity-50",
							"border border-transparent bg-white text-black rounded-[8px] px-4 py-1.5",
							"transition-colors duration-300 ease-in-out",
							"hover:bg-black hover:text-white hover:border-white",
							"active:bg-white active:text-black"
						)}
					>
						<p className='text-[16px] font-mona'>Edit rest days</p>
					</button>
				</div>
			</div>

			{/*  */}
			<div className='flex items-center gap-10 mt-6'>
				<div className='flex items-center gap-3'>
					<div className='rounded-xl h-2 bg-yellow-600 aspect-square' />
					<p className='b-text text-zinc-400'>Work days</p>
				</div>
				<div className='flex items-center gap-3'>
					<div className='rounded-xl h-2 bg-green-600 aspect-square' />
					<p className='b-text text-zinc-400'>Rest days</p>
				</div>
			</div>

			<div className='w-full flex items-center justify-between mt-4'>
				<div className='flex items-center gap-2'>
					{isPending
						? Array(7)
								.fill(null)
								.map((_, index) => (
									<div
										key={index}
										className='px-4 py-2.5 rounded-[8px] flex justify-center sub-container items-center '
									>
										<Skeleton className='w-[36px] h-[16px] rounded-[8px]' />
									</div>
								))
						: ScheduleWeek.map((day, index) => (
								<div
									key={day + index}
									className={cn(
										"flex border border-zinc-800 py-1.5  px-4 rounded-[8px]",
										isDayOff(day)
											? "text-green-500 "
											: "text-yellow-500 "
									)}
								>
									<p className={cn("capitalize b-text")}>
										{getLongDayFromShort(day)}
									</p>
								</div>
						  ))}
				</div>
			</div>
		</div>
	);
};

export default OffdaysSetter;

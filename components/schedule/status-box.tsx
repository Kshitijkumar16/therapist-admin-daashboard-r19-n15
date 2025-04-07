"use client";
import { useScheduleSetterIsDirty } from "@/hooks/schedule/use-schedule-setter-isdirty";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Skeleton } from "../ui/skeleton";

const StatusBox = ({
	isPending,
	dayLive,
}: {
	isPending: boolean;
	dayLive: { value: boolean | undefined };
}) => {
	const { isScheduleDirty, isDeleteDirty } = useScheduleSetterIsDirty();

	console.log("live value: " + JSON.stringify(dayLive));

	return (
		<div>
			{isScheduleDirty === true || isDeleteDirty === true ? (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className='sub-container flex items-center gap-3 px-4 py-1.5 rounded-[8px]'
				>
					{isPending === true ? (
						<Skeleton className='h-2 rounded-full aspect-square' />
					) : (
						<div
							className={cn("h-2 rounded-full aspect-square", "bg-yellow-700")}
						/>
					)}

					{isPending === true ? (
						<Skeleton className='w-[100px] h-[16px] rounded-[8px]' />
					) : (
						<div>
							<p className='b-text text-yellow-600'>Unsaved changes</p>
						</div>
					)}
				</motion.div>
			) : (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.3, ease: "easeInOut" }}
					className='sub-container flex items-center gap-3 px-4 py-1.5 rounded-[8px]'
				>
					{isPending === true ? (
						<Skeleton className='h-2 rounded-full aspect-square' />
					) : (
						<div
							className={cn(
								"h-2 rounded-full aspect-square",
								dayLive.value === undefined
									? "bg-zinc-700"
									: dayLive.value !== undefined && dayLive.value === false
									? "bg-yellow-500"
									: dayLive.value !== undefined &&
									  dayLive.value === true &&
									  "bg-red-600 animate-pulse"
							)}
						/>
					)}

					{isPending === true ? (
						<Skeleton className='w-[60px] h-[16px] rounded-[8px]' />
					) : (
						<div>
							{dayLive.value === undefined ? (
								<p className='b-text text-zinc-500'>No data</p>
							) : dayLive.value !== undefined && dayLive.value === false ? (
								<p className='b-text text-white'>Paused</p>
							) : (
								dayLive.value !== undefined &&
								dayLive.value === true && (
									<p className='b-text text-white'>Live</p>
								)
							)}
						</div>
					)}
				</motion.div>
			)}
		</div>
	);
};

export default StatusBox;

import SetUpcomingSchedule from "@/components/schedule/upcoming-schedule";
import { cn } from "@/lib/utils";
import { useGetOffdays } from "@/mutations/schedule-feature/use-getOffDays";

const SchedulePage = () => {
	return (
		<div className=''>
			<SetUpcomingSchedule />

			<div className='dc-px flex justify-start items-start'>
				<div
					className={cn(
						"w-[208px] flex flex-col items-center justify-center p-5 rounded-[16px]",
						"sub-container"
					)}
				>
					<p className='b-text text-white/50 capitalize'>Mon</p>
					<p className={cn("subheading text-white mt-5")}>23</p>
					<p className='b-text text-white mt-2'>March</p>

					<div className='mt-10 w-full'>
						<div className='border-t border-t-zinc-800 h-[52px] w-full flex justify-center items-center'>
							<p className='b-text text-white'>
								10:00&nbsp;&nbsp;-&nbsp;&nbsp;10:45
							</p>
						</div>
						<div className='border-t border-t-zinc-800 h-[52px] w-full flex justify-center items-center'>
							<p className='b-text text-white'>
								10:00&nbsp;&nbsp;-&nbsp;&nbsp;10:45
							</p>
						</div>
						<div className='border-t border-t-zinc-800 h-[52px] w-full flex justify-center items-center'>
							<p className='b-text text-white'>
								10:00&nbsp;&nbsp;-&nbsp;&nbsp;10:45
							</p>
						</div>
						<div className='border-t border-t-zinc-800 h-[52px] w-full flex justify-center items-center'>
							<p className='b-text text-white'>
								10:00&nbsp;&nbsp;-&nbsp;&nbsp;10:45
							</p>
						</div>
						<div className='border-t border-t-zinc-800 h-[52px] w-full flex justify-center items-center'>
							<p className='b-text text-white'>
								10:00&nbsp;&nbsp;-&nbsp;&nbsp;10:45
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* info */}
			<div className='mt-[75svh] flex flex-col space-y-[20px]'>
				<p className='text-white text-2xl'>1. Set available time slots</p>
				<p className='text-white text-2xl'>
					2. See booked slots (day, week, month)
				</p>
				<p className='text-white text-2xl'>3. Past appointements data</p>
			</div>
		</div>
	);
};

export default SchedulePage;

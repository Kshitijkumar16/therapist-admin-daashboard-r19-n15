import OffdaysSetter from "@/components/schedule/rest-days";
import SetUpcomingSchedule from "@/components/schedule/upcoming-schedule";
import { cn } from "@/lib/utils";
import { useGetOffdays } from "@/mutations/schedule-feature/use-getOnlyOffDays";

const SchedulePage = () => {
	return (
		<div className=''>
			<SetUpcomingSchedule />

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

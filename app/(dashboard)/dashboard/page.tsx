import TimeTracker from "@/components/dashboard/time-tracker";
import TodaysAppointments from "@/components/dashboard/todays-schedule";
import { List } from "lucide-react";

const DashboardPage = () => {
	return (
		<div className='space-y-[40px]'>
			<div className='flex flex-wrap gap-[40px] justify-between'>
				<TodaysAppointments />
				<TimeTracker />
			</div>
			<div className='flex flex-wrap gap-[40px]'>
				<div className='flex flex-grow group h-[420px] dc-container bg-black'>
					<div className='dc-header w-full'>
						<div className='dc-icon-div'>
							<List className='dc-icon' />
							<p className='dc-title'>Tasks</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DashboardPage;

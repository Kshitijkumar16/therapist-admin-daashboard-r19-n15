import { getCurrent } from "@/app/actions";
import DashboardTopBar from "@/components/dashboard/dashboard-topbar";
import TimeTracker from "@/components/dashboard/time-tracker";
import TodaysAppointments from "@/components/dashboard/todays-schedule";
import { List } from "lucide-react";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
	const user = await getCurrent();

	if (!user) redirect("/login");

	return (
		<div>
			<DashboardTopBar name={user?.name} />
			<div className='space-y-[40px] h-[200svh]'>
				<div className='flex flex-wrap gap-[40px] justify-between'>
					<TodaysAppointments />
					<TimeTracker />
				</div>
				<div className='flex flex-wrap gap-[40px]'>
					<div className='flex flex-grow group h-[420px] dc-container '>
						<div className='dc-header w-full'>
							<div className='dc-icon-div'>
								<List className='dc-icon' />
								<p className='dc-title'>Tasks</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DashboardPage;

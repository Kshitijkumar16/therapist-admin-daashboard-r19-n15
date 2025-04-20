import { getCurrent } from "@/server-actions/getCurrent";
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
			<DashboardTopBar />
			<div className='h-[20px]' />
			<div className='h-screen'></div>
		</div>
	);
};

export default DashboardPage;

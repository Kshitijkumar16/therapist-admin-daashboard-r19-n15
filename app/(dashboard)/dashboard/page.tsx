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
			<div className='h-[220svh] '></div>
		</div>
	);
};

export default DashboardPage;

import { getCurrentUser } from "@/server-queries/getCurrentUser";
import DashboardTopBar from "@/components/dashboard/dashboard-topbar";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
	const user = await getCurrentUser();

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

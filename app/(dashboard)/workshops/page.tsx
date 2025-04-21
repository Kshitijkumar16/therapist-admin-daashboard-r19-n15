import { getCurrentUser } from "@/server-queries/getCurrentUser";
import WorkshopsTopbar from "@/components/workshops/workshops-topbar";
import { redirect } from "next/navigation";
import React from "react";

const WorkshopsPage = async () => {
	const user = getCurrentUser();
	if (!user) redirect("/login");

	return (
		<div>
			<WorkshopsTopbar />
			<div className='h-[20px]' />
			<div className='h-screen'></div>
		</div>
		// <div className='flex flex-col space-y-[20px]'>
		// 	<p className='text-white text-2xl'>1. Ongoing event</p>
		// 	<p className='text-white text-2xl'>2. Create a new event</p>
		// 	<p className='text-white text-2xl'>3. Past events</p>
		// </div>
	);
};

export default WorkshopsPage;

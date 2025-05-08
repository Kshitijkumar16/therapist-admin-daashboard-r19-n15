import ModifyScheduleDrawer from "@/components/schedule/modify-schedule-drawer";
import CreateWorkshop from "@/components/workshops/create-workshop";
import WorkshopsTopbar from "@/components/workshops/workshops-topbar";
import { getCurrentUser } from "@/server-queries/getCurrentUser";
import { redirect } from "next/navigation";
import React from "react";

const CreateWorkshopPage = async () => {
	const user = await getCurrentUser();

	if (!user) redirect("/login");

	return (
		<div>
			<WorkshopsTopbar />
			<div className='h-[20px]'></div>
			<CreateWorkshop />
		</div>
	);
};

export default CreateWorkshopPage;

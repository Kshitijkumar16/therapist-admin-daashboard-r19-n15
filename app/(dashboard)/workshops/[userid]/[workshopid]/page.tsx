import { getCurrent } from "@/app/actions";
import WorkshopsTopbar from "@/components/workshops/workshops-topbar";
import { redirect } from "next/navigation";
import React from "react";

const IndividualWorkshopPage = async ({
	params,
}: {
	params: Promise<{ userid: string; workshopid: string }>;
}) => {
	const { userid, workshopid } = await params;

	const user = await getCurrent();

	if (!user || user?.$id !== userid) {
		redirect("/dashboard");
	}

	return (
		<div className=''>
			<WorkshopsTopbar />
			<div className='h-[20px]'></div>
			<div className='h-screen text-white'>Individual workshop id: </div>
		</div>
	);
};

export default IndividualWorkshopPage;

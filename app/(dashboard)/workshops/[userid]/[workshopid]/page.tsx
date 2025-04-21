import { getCurrent } from "@/server-queries/getCurrent";
import IndividualWorkshopTopbar from "@/components/workshops/individual-workshop-topbar";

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
			<IndividualWorkshopTopbar workshopid={workshopid} />
			<div className='h-[20px]'></div>
			<div className='h-screen text-white'>
				Individual workshop id: {workshopid}
			</div>
		</div>
	);
};

export default IndividualWorkshopPage;

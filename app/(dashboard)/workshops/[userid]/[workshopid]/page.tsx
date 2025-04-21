import { getCurrentUser } from "@/server-queries/getCurrentUser";
import IndividualWorkshopTopbar from "@/components/workshops/individual-workshop-topbar";

import { redirect } from "next/navigation";
import React from "react";
import { getWorkshopDetails } from "@/server-queries/getWorkShopDetails";

const IndividualWorkshopPage = async ({
	params,
}: {
	params: Promise<{ userid: string; workshopid: string }>;
}) => {
	const { userid, workshopid } = await params;

	const user = await getCurrentUser();

	const workshopDetails = await getWorkshopDetails({ workshopid });

	if (!workshopDetails || workshopDetails.total === 0) redirect("/workshops");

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

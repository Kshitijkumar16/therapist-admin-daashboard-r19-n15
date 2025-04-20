import { getCurrent } from "@/server-actions/getCurrent";
import IndividualWorkshopTopbar from "@/components/workshops/individual-workshop-topbar";

import { redirect } from "next/navigation";
import React from "react";

const IndividualWorkshopPage = async ({
	params,
}: {
	params: Promise<{ userid: string; workshoptabid: string }>;
}) => {
	const { userid, workshoptabid } = await params;

	const user = await getCurrent();

	if (!user || user?.$id !== userid) {
		redirect("/dashboard");
	}

	return (
		<div className=''>
			<IndividualWorkshopTopbar workshoptabid={workshoptabid} />
			<div className='h-[20px]'></div>
			<div className='h-screen text-white'>
				Individual workshop id: {workshoptabid}
			</div>
		</div>
	);
};

export default IndividualWorkshopPage;

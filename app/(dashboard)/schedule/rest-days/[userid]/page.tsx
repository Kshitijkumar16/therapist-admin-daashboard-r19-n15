import { getCurrentUser } from "@/server-queries/getCurrentUser";
import RestDays from "@/components/schedule/rest-days-setter";
import RestDaysModal from "@/components/schedule/rest-days-modal";
import { redirect } from "next/navigation";
import React from "react";

const RestDaysPage = async ({
	params,
}: {
	params: Promise<{ userid: string }>;
}) => {
	const { userid } = await params;
	const user = await getCurrentUser();

	if (!user || userid !== user?.$id) {
		redirect("/");
	}

	return (
		<div className=''>
			<RestDaysModal>
				<RestDays params={{ userid }} />
			</RestDaysModal>
		</div>
	);
};

export default RestDaysPage;

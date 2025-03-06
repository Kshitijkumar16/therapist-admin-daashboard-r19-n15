import { getCurrent } from "@/app/actions";
import ModifyScheduleModal from "@/components/schedule/modify-schedule-modal";
import { redirect } from "next/navigation";
import React from "react";

const CreateModifySchedulePage = async ({
	params,
}: {
	params: Promise<{ userid: string; sdate: string }>;
}) => {
	const { userid } = await params;
	
	const user = await getCurrent();
	if (!user || userid !== user?.$id) redirect("/");
	
	return (
		<div className=''>
			<ModifyScheduleModal />
		</div>
	);
};

export default CreateModifySchedulePage;

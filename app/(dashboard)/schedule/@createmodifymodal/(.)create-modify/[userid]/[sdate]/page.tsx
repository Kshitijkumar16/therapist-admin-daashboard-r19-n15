import { getCurrent } from "@/app/actions";
import ModifyScheduleModal from "@/components/schedule/modify-schedule-modal";
import ModifyScheduleDrawer from "@/components/schedule/modify-schedule-modal-provider";
import { redirect } from "next/navigation";

const CreateModifySchedulePage = async ({
	params,
}: {
	params: Promise<{ userid: string; sdate: string }>;
}) => {
	const { userid } = await params;
	const user = await getCurrent();

	if (!user || userid !== user?.$id) {
		redirect("/");
	}

	// Suspense boundary for the user data fetching
	return (
		<div>
			<ModifyScheduleDrawer>
				<ModifyScheduleModal />
			</ModifyScheduleDrawer>
		</div>
	);
};

export default CreateModifySchedulePage;

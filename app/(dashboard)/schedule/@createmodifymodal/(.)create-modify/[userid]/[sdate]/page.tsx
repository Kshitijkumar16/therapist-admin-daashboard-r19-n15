import { getCurrent } from "@/app/actions";
import ModifyScheduleModal from "@/components/schedule/modify-schedule-modal";
import { redirect } from "next/navigation";
import ModifyScheduleModalProvider from "@/components/schedule/modify-schedule-modal-provider";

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
			<ModifyScheduleModalProvider title='Schedule'>
				<ModifyScheduleModal />
			</ModifyScheduleModalProvider>
		</div>
	);
};

export default CreateModifySchedulePage;

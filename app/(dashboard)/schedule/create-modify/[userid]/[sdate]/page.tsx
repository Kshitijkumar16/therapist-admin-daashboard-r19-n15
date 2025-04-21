import { getCurrentUser } from "@/server-queries/getCurrentUser";
import ModifySchedule from "@/components/schedule/modify-schedule";
import ModifyScheduleDrawer from "@/components/schedule/modify-schedule-drawer";
import { redirect } from "next/navigation";

const CreateModifySchedulePage = async ({
	params,
}: {
	params: Promise<{ userid: string; sdate: string }>;
}) => {
	const { userid, sdate } = await params;

	const user = await getCurrentUser();

	if (!user || userid !== user?.$id) {
		redirect("/");
	}

	return (
		<div>
			<ModifyScheduleDrawer>
				<ModifySchedule params={{ userid, sdate }} />
			</ModifyScheduleDrawer>
		</div>
	);
};

export default CreateModifySchedulePage;

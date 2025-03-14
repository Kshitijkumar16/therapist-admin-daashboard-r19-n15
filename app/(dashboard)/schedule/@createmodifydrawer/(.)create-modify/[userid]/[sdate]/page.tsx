import { getCurrent } from "@/app/actions";
import ModifySchedule from "@/components/schedule/modify-schedule";
import ModifyScheduleDrawer from "@/components/schedule/modify-schedule-drawer";
import { redirect } from "next/navigation";

const CreateModifySchedulePage = async ({
	params,
}: {
	params: Promise<{ userid: string; sdate: string }>;
}) => {
	const { userid, sdate } = await params;
	const user = await getCurrent();

	console.log("userid: " + userid);
	console.log("Date: " + sdate);

	if (!user || userid !== user?.$id) {
		redirect("/");
	}

	// Suspense boundary for the user data fetching
	return (
		<div>
			<ModifyScheduleDrawer>
				<ModifySchedule params={{ userid, sdate }} />
			</ModifyScheduleDrawer>
		</div>
	);
};

export default CreateModifySchedulePage;

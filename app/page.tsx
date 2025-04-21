import Greeting from "@/components/landing-screen/greeting";
import React from "react";
import { getCurrentUser } from "../server-queries/getCurrentUser";
import { TargetType } from "@/types";

const LandingPage = async () => {
	let targetLink: TargetType = "/login";

	const user = await getCurrentUser();

	if (user) {
		if (user.phoneVerification === true) {
			targetLink = "/dashboard";
		} else {
			targetLink = "/onboarding";
		}
	}

	return (
		<div className=''>
			<Greeting target={targetLink} />
		</div>
	);
};

export default LandingPage;

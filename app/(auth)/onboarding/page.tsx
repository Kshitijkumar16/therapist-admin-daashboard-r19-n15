import { getCurrentUser } from "@/server-queries/getCurrentUser";
import { redirect } from "next/navigation";

import OnboardingForm from "@/components/forms/onboarding-form";

const OnboardingPage = async () => {
	const user = await getCurrentUser();

	if (!user) redirect("/login");
	if (user.phoneVerification === true) redirect("/dashboard");

	return (
		<div>
			<OnboardingForm />
		</div>
	);
};

export default OnboardingPage;

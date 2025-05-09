import { getCurrentUser } from "@/server-queries/getCurrentUser";
import SignUpForm from "@/components/forms/sign-up-form";
import { redirect } from "next/navigation";
import React from "react";

const SignUpPage = async () => {
	const user = await getCurrentUser();

	console.log(user);

	if (user) {
		console.log("user: \n", user);
		if (user.phoneVerification === true) {
			redirect("/dashboard");
		}
		if (user.phoneVerification === false) {
			redirect("/onboarding");
		}
	}

	return (
		<div>
			<SignUpForm />
		</div>
	);
};

export default SignUpPage;

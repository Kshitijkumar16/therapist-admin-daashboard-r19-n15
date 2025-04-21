import { getCurrentUser } from "@/server-queries/getCurrentUser";
import React from "react";

const CreateWorkshopPage = async () => {
	const user = await getCurrentUser();

	return <div>CreateWorkshopPage</div>;
};

export default CreateWorkshopPage;

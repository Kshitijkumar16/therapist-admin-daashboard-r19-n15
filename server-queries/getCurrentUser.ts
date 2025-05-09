"use server";

import { createSessionClient } from "@/lib/appwrite";

export const getCurrentUser = async () => {
	try {
		const { account } = await createSessionClient();

		console.log("account operating");

		return await account.get();
	} catch {
		return null;
	}
};

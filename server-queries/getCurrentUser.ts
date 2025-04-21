"use server";

import { AUTH_COOKIE } from "@/constants";
import { createSessionClient } from "@/lib/appwrite";
import { cookies } from "next/headers";
import { Account, Client } from "node-appwrite";

export const getCurrentUser = async () => {
	try {
		const { account } = await createSessionClient();
		return await account.get();
	} catch {
		return null;
	}
};

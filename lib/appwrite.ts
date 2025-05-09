import "server-only";

import { Client, Account, Storage, Users, Databases } from "node-appwrite";
import { cookies } from "next/headers";
import { AUTH_COOKIE } from "@/constants";
import { ENDPOINT, PROJECT_ID } from "@/config";

export async function createSessionClient() {
	const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);

	const session = (await cookies()).get(AUTH_COOKIE);

	console.log(session);

	if (!session || !session.value) {
		throw new Error("Unauthorised");
	}

	client.setSession(session.value);

	return {
		get account() {
			return new Account(client);
		},
		get databases() {
			return new Databases(client);
		},
	};
}

export async function createAdminClient() {
	const client = new Client()
		.setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
		.setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!)
		.setKey(process.env.NEXT_APPWRITE_API_KEY!);

	return {
		get account() {
			return new Account(client);
		},
	};
}

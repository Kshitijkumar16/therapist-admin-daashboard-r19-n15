import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createAdminClient } from "@/lib/appwrite";
import { ID, Query } from "node-appwrite";
import { deleteCookie, setCookie } from "hono/cookie";
import { sessionMiddleware } from "@/lib/session-middleware";
import { AUTH_COOKIE } from "@/constants";
import {
	signUpformSchema,
	onboardingFormSchema,
	sendOTPSchema,
	loginFormSchema,
} from "@/validators/auth-schemas";
import { z } from "zod";
import { DATABASE_ID, WORKSHOPS_CID } from "@/config";

const app = new Hono().post(
	"/loadworkshopdetails",
	sessionMiddleware,
	zValidator("json", z.object({ tabId: z.string() })),
	async (c) => {
		const databases = c.get("databases");

		const { tabId } = c.req.valid("json");

		const res = await databases.listDocuments(DATABASE_ID, WORKSHOPS_CID, [
			Query.equal("tab_id", tabId),
		]);

		return c.json({ data: res.documents[0] });
	}
);

export default app;

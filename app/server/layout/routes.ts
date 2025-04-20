import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createAdminClient } from "@/lib/appwrite";
import { ID, Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";

import {
	APPOINTMENT_CID,
	DATABASE_ID,
	OFFDAYS_CID,
	SCHEDULE_CID,
	SLOT_LENGTH_CID,
	SLOT_LENGTH_DOC_ID,
	WORKSHOP_TABS_CID,
} from "@/config";

const app = new Hono().get("/loadworkshops", sessionMiddleware, async (c) => {
	const databases = c.get("databases");

	const res = await databases.listDocuments(DATABASE_ID, WORKSHOP_TABS_CID, [
		Query.equal("state", "active"),
	]);

	return c.json({ data: res });
});

export default app;

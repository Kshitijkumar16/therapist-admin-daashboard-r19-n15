import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";

import { DATABASE_ID, WORKSHOPS_CID } from "@/config";

const app = new Hono().get("/loadactiveworkshops", sessionMiddleware, async (c) => {
	const databases = c.get("databases");

	const res = await databases.listDocuments(DATABASE_ID, WORKSHOPS_CID, [
		Query.equal("workshop_state", "active"),
	]);

	return c.json({ data: res });
});

export default app;

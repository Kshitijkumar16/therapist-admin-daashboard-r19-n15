import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { ID, Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";

import { z } from "zod";
import { DATABASE_ID, WORKSHOPS_CID } from "@/config";

const app = new Hono().post(
	"/loadworkshopdetails",
	sessionMiddleware,
	zValidator("json", z.object({ workshopid: z.string() })),
	async (c) => {
		const databases = c.get("databases");

		const { workshopid } = c.req.valid("json");

		const res = await databases.listDocuments(DATABASE_ID, WORKSHOPS_CID, [
			Query.equal("$id", workshopid),
		]);

		return c.json({ data: res.documents[0] });
	}
);

export default app;

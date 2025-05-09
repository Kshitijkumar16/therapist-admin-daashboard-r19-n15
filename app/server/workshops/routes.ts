import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { ID, Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";

import { z } from "zod";
import { DATABASE_ID, WORKSHOPS_CID } from "@/config";
import { createWorkshopAPIschema } from "@/validators/workshop-schemas";

const app = new Hono()
	.post(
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
	)
	.post(
		"/createnewworkshop",
		zValidator("json", createWorkshopAPIschema),
		sessionMiddleware,
		async (c) => {
			const { form, moneyType } = c.req.valid("json");
			console.log("form:", JSON.stringify(form));
			console.log("moneyType:", JSON.stringify(moneyType));
			const databases = c.get("databases");

			const res = databases.createDocument(
				DATABASE_ID,
				WORKSHOPS_CID,
				ID.unique(),
				{
					workshop_name: form.workshop_name,
					workshop_state:
						new Date(form.workshop_start_date) > new Date()
							? "upcoming"
							: "active",
					workshop_nickname: form.workshop_nickname,
					workshop_start_date: form.workshop_start_date,
					workshop_end_date: form.workshop_end_date,
					money_type: moneyType,
					workshop_fee: Number(form.workshop_fee),
					workshop_description: form.workshop_description,
					workshop_subtitle: form.workshop_subtitle,
					total_seats: Number(form.total_seats),
					workshop_address: form.workshop_address,
					address_url: form.address_link,
				}
			);

			return c.json({ data: res });
		}
	);

export default app;

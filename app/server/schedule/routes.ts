import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { ID, Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";
import {
	getSchedulesRequestSchema,
	updateOffdaysSchema,
} from "@/validators/schedule-schemas";
import { DATABASE_ID, OFFDAYS_CID, SCHEDULE_CID } from "@/config";
import { z } from "zod";
import { GetSchedulesResponse, ScheduleType, WorkDayType } from "@/types";
import { appFormatDate, extractAppTime } from "@/lib/utils";

const app = new Hono()
	.get("/getoffdays", sessionMiddleware, async (c) => {
		const databases = c.get("databases");

		const offDays = await databases.listDocuments(DATABASE_ID, OFFDAYS_CID, [
			Query.equal("offday", true),
		]);

		return c.json({ data: offDays });
	})
	.post(
		"/setoffdays",
		sessionMiddleware,
		zValidator("json", updateOffdaysSchema),
		async (c) => {
			const databases = c.get("databases");
			const { daysArray } = c.req.valid("json");

			try {
				const updatePromises = [];

				for (const dayData of daysArray) {
					const documents = await databases.listDocuments(
						DATABASE_ID,
						OFFDAYS_CID,
						[Query.equal("day", dayData.day)]
					);

					if (documents.documents.length > 0) {
						const dayDocument = documents.documents[0];

						const updatePromise = databases.updateDocument(
							DATABASE_ID,
							OFFDAYS_CID,
							dayDocument.$id,
							{
								offDay: dayData.offDay,
							}
						);

						updatePromises.push(updatePromise);
					} else {
						console.warn(`Document for day ${dayData.day} not found`);
					}
				}

				await Promise.all(updatePromises);

				console.log("updated days: ", daysArray.length);

				return c.json({ success: "ok" });
			} catch (error: any) {
				console.error("Set off-days details:", {
					message: error.message,
					code: error.code,
					type: error.type,
					stack: error.stack,
				});

				return c.json(
					{
						error: error.message || "Failed to update off days",
						code: error.code,
						type: error.type,
					},
					500
				);
			}
		}
	)
	.post(
		"/getschedules",
		sessionMiddleware,
		zValidator("json", getSchedulesRequestSchema),
		async (c) => {
			try {
				const databases = c.get("databases");

				const workDayDates: string[] = c.req.valid("json");

				const schedulesPromises: Promise<ScheduleType[]>[] = workDayDates.map(
					async (date) => {
						const response = await databases.listDocuments(
							DATABASE_ID,
							SCHEDULE_CID,
							[Query.equal("schedule_date", date)]
						);

						return response.documents.map(
							(doc: any): ScheduleType => ({
								date: appFormatDate(doc.schedule_date),
								slot_number: doc.slot_number,
								slot_start_time: extractAppTime(doc.slot_start_time),
								slot_end_time: extractAppTime(doc.slot_end_time),
							})
						);
					}
				);

				const schedulesNestedArray = await Promise.all(schedulesPromises);

				const schedules: ScheduleType[] = schedulesNestedArray.flat();

				return c.json({ data: schedules });
			} catch (error: any) {
				console.error("Error fetching schedule:", error);
				return c.json(
					{ error: error.message || "Failed to fetch schedule" },
					500
				);
			}
		}
	);

export default app;

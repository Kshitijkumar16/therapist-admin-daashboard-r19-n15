import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { ID, Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";
import {
	getSchedulesRequestSchema,
	getSingleDayScheduleSchema,
	updateOffdaysSchema,
	updateSlotLengthSchema,
} from "@/validators/schedule-schemas";

import {
	APPOINTMENT_CID,
	DATABASE_ID,
	OFFDAYS_CID,
	SCHEDULE_CID,
	SLOT_LENGTH_CID,
	SLOT_LENGTH_DOC_ID,
} from "@/config";

import { z } from "zod";
import {
	GetSchedulesResponse,
	ScheduleArrayType,
	SlotType,
	WorkDayType,
} from "@/types";
import {
	appFormatDate,
	extractAppTime,
	getSingleDaySlotNumbers,
	getTextDate,
	getTotalSlotsInfo,
} from "@/lib/utils";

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
				const users = c.get("users");
				const workDayDates: string[] = c.req.valid("json");

				const weekLive: { value: boolean | undefined } = { value: undefined };
				const weekMadeLiveOn: { value: string | undefined } = {
					value: undefined,
				};

				const lastUpdated: {
					userName: string | undefined;
					userId: string | undefined;
					time: string | undefined;
				} = { userName: undefined, userId: undefined, time: undefined };

				const schedules = await Promise.all(
					workDayDates.map(async (date) => {
						const slotGroupDay = await databases.listDocuments(
							DATABASE_ID,
							SCHEDULE_CID,
							[
								Query.equal("schedule_date", date),
								Query.orderAsc("slot_number"),
							]
						);

						const slots: SlotType[] = [];
						var dayLive: boolean | undefined = undefined;

						// return empty slots for if no schedule found
						if (slotGroupDay.documents.length === 0) {
							return {
								date: date,
								dayLive: undefined,
								slots: [],
							};
						}

						for (const slot of slotGroupDay.documents) {
							// Track last update
							if (
								lastUpdated.time === undefined ||
								slot.$updatedAt > lastUpdated.time
							) {
								lastUpdated.time = slot.$updatedAt;
								lastUpdated.userId = slot.last_updated_userId;
							}

							// Get user name
							let bookedByUserName = "";
							if (slot.status === "booked") {
								const user = await users.get(slot.booked_userId);
								bookedByUserName = user.name;
							}

							slots.push({
								slotLive: slot.isLive,
								slot_number: slot.slot_number,
								slot_start_time: extractAppTime(slot.start_time),
								slot_end_time: extractAppTime(slot.end_time),
								slot_status: slot.status,
								appointmentId: slot.appointment_id,
								slotMadeLiveOn: appFormatDate(slot.madeLiveOn),
								bookedByUserName,
							});

							if (slot.isLive === true && dayLive === undefined) {
								dayLive = true;
							} else {
								dayLive = false;
							}

							if (
								slot.isLive === true &&
								(weekLive.value === undefined || weekLive.value === false)
							) {
								weekLive.value = true;
							}

							if (
								slot.madeLiveOn !== null &&
								(weekMadeLiveOn.value === undefined ||
									weekMadeLiveOn.value > slot.madeLiveOn)
							) {
								weekMadeLiveOn.value = slot.madeLiveOn;
							}
						}

						return {
							date: appFormatDate(slotGroupDay.documents[0].schedule_date),
							dayLive,
							slots,
						};
					})
				);

				// Get last updated user name
				if (lastUpdated.userId) {
					console.log("From schedules:" + lastUpdated.userId);
					const user = await users.get(lastUpdated.userId);
					lastUpdated.userName = user?.name;
				}

				if (weekMadeLiveOn.value !== undefined) {
					getTextDate(weekMadeLiveOn.value);
				}

				const slotNumbers = getTotalSlotsInfo(schedules);

				return c.json({
					data: schedules,
					weekLive,
					lastUpdated,
					weekMadeLiveOn,
					slotNumbers,
				});
			} catch (error: any) {
				console.error("Error fetching schedule:", error);
				return c.json(
					{ error: error.message || "Failed to fetch schedule" },
					500
				);
			}
		}
	)
	.get("/getuserbyid", sessionMiddleware, async (c) => {
		const account = c.get("account");

		try {
			const user = await account.get();

			return c.json({ data: user });
		} catch (error: any) {
			console.error("Get user id details:", {
				message: error.message,
				code: error.code,
				type: error.type,
				stack: error.stack,
			});

			return c.json(
				{
					error: error.message || "Failed to get user id",
					code: error.code,
					type: error.type,
				},
				500
			);
		}
	})
	.post(
		"/getsingledayschedule",
		sessionMiddleware,
		zValidator("json", getSingleDayScheduleSchema),
		async (c) => {
			const databases = c.get("databases");
			const users = c.get("users");
			const date: string = c.req.valid("json");

			const slots: SlotType[] = [];

			var slotNumbers: { total: number; booked: number; available: number } = {
				total: 0,
				booked: 0,
				available: 0,
			};

			const dayLive: { value: boolean | undefined } = { value: undefined };

			const dayMadeLiveOn: { value: string | undefined } = {
				value: undefined,
			};

			const lastUpdated: {
				userName: string | undefined;
				userId: string | undefined;
				time: string | undefined;
			} = { userName: undefined, userId: undefined, time: undefined };

			try {
				const schedule = await databases.listDocuments(
					DATABASE_ID,
					SCHEDULE_CID,
					[Query.equal("schedule_date", date), Query.orderAsc("slot_number")]
				);

				// return empty slots for if no schedule found
				if (schedule.documents.length === 0) {
					return c.json({
						data: slots,
						dayLive,
						lastUpdated,
						dayMadeLiveOn,
						slotNumbers,
					});
				}

				for (const slot of schedule.documents) {
					if (slot.isLive === true && dayLive.value === undefined) {
						dayLive.value = true;
					} else {
						dayLive.value = false;
					}

					if (
						lastUpdated.time === undefined ||
						slot.$updatedAt > lastUpdated.time
					) {
						lastUpdated.time = slot.$updatedAt;
						lastUpdated.userId = slot.last_updated_userId;
					}

					// Get user name
					let bookedByUserName = "";
					if (slot.status === "booked") {
						const user = await users.get(slot.booked_userId);
						bookedByUserName = user.name;
					}

					if (
						slot.madeLiveOn !== null &&
						(dayMadeLiveOn.value === undefined ||
							dayMadeLiveOn.value > slot.madeLiveOn)
					) {
						dayMadeLiveOn.value = slot.madeLiveOn;
					}

					slots.push({
						slotLive: slot.isLive,
						slot_number: slot.slot_number,
						slot_start_time: extractAppTime(slot.start_time),
						slot_end_time: extractAppTime(slot.end_time),
						slot_status: slot.status,
						appointmentId: slot.appointment_id,
						slotMadeLiveOn: appFormatDate(slot.madeLiveOn),
						bookedByUserName,
					});
				}

				// Get last updated user name
				if (lastUpdated.userId) {
					const user = await users.get(lastUpdated.userId);
					lastUpdated.userName = user?.name;
				}

				if (dayMadeLiveOn.value !== undefined) {
					getTextDate(dayMadeLiveOn.value);
				}

				slotNumbers = getSingleDaySlotNumbers(slots);

				return c.json({
					data: slots,
					dayLive,
					lastUpdated,
					dayMadeLiveOn,
					slotNumbers,
				});
			} catch (error: any) {
				console.error("Error fetching single day schedule:", error);
				return c.json(
					{ error: error.message || "Failed to fetch single day schedule" },
					500
				);
			}
		}
	)
	.get("/getslotlength", sessionMiddleware, async (c) => {
		const databases = c.get("databases");
		const users = c.get("users");

		const res = await databases.listDocuments(DATABASE_ID, SLOT_LENGTH_CID, [
			Query.equal("$id", SLOT_LENGTH_DOC_ID),
		]);

		return c.json({ data: res.documents[0] });
	})
	.post(
		"/setslotlength",
		sessionMiddleware,
		zValidator("json", updateSlotLengthSchema),
		async (c) => {
			const databases = c.get("databases");
			const currentuser = c.get("currentuser");

			const slotValue: number = c.req.valid("json");

			const userId = currentuser.$id;

			const res = await databases.updateDocument(
				DATABASE_ID,
				SLOT_LENGTH_CID,
				SLOT_LENGTH_DOC_ID,
				{
					value: slotValue,
					last_edited_userid: userId,
				}
			);

			return c.json({ data: res });
		}
	);
export default app;

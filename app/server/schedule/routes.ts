import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { ID, Query } from "node-appwrite";
import { sessionMiddleware } from "@/lib/session-middleware";
import {
	cleanScheduleByDateSchema,
	getSchedulesRequestSchema,
	getSingleDayScheduleSchema,
	slotDeleteSchema,
	updateOffdaysSchema,
	updateSlotLengthSchema,
	uploadScheduleSchema,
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
	appWriteTimeFormat,
	extractAppTime,
	getSingleDaySlotNumbers,
	getTextDate,
	getTotalSlotsInfo,
} from "@/lib/utils";
import {
	ScheduleApplyType,
	ScheduleSaveType,
} from "@/constants/dashboard-index";

const app = new Hono()
	.get("/getonlyoffdays", sessionMiddleware, async (c) => {
		const databases = c.get("databases");

		const offDays = await databases.listDocuments(DATABASE_ID, OFFDAYS_CID, [
			Query.equal("offday", true),
		]);

		return c.json({ data: offDays });
	})
	.get("/getoffdayweek", sessionMiddleware, async (c) => {
		const databases = c.get("databases");

		const offdays = await databases.listDocuments(DATABASE_ID, OFFDAYS_CID);

		return c.json({ data: offdays });
	})
	.post(
		"/setoffdays",
		sessionMiddleware,
		zValidator("json", updateOffdaysSchema),
		async (c) => {
			const databases = c.get("databases");
			const { offDays } = c.req.valid("json");

			try {
				const updatePromises = [];

				for (const day of offDays) {
					const updatePromise = databases.updateDocument(
						DATABASE_ID,
						OFFDAYS_CID,
						day.id,
						{
							offday: day.offday,
						}
					);

					updatePromises.push(updatePromise);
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

				const workDayDates: string[] = c.req.valid("json");

				const weekLive: { value: boolean | undefined } = { value: undefined };
				const weekMadeLiveOn: { value: string | undefined } = {
					value: undefined,
				};

				const lastUpdated: {
					userId: string | undefined;
					time: string | undefined;
				} = { userId: undefined, time: undefined };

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
								dayLive: { value: undefined },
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

							slots.push({
								slotLive: slot.isLive,
								slot_number: slot.slot_number,
								slot_start_time: slot.slot_start_time,
								slot_end_time: slot.slot_end_time,
								slot_status: slot.slot_status,
								appointmentId: slot.appointment_id,
								slotMadeLiveOn: appFormatDate(slot.madeLiveOn),
								$createdAt: slot.$createdAt,
								$id: slot.$id,
							});

							if (slot.isLive === true && dayLive === undefined) {
								dayLive = true;
							} else if (slot.isLive === false && dayLive === undefined) {
								dayLive = false;
							}

							if (
								slot.isLive === true &&
								(weekLive.value === undefined || weekLive.value === false)
							) {
								weekLive.value = true;
							} else if (
								slot.isLive === false &&
								weekLive.value === undefined
							) {
								weekLive.value = false;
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
							dayLive: { value: dayLive },
							slots,
						};
					})
				);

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
			const date: string = c.req.valid("json");

			const slots: SlotType[] = [];

			const dayLive: { value: boolean | undefined } = { value: undefined };

			const dayMadeLiveOn: { value: string | undefined } = {
				value: undefined,
			};

			const lastUpdated: {
				userId: string | undefined;
				time: string | undefined;
			} = { userId: undefined, time: undefined };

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
					});
				}

				for (const slot of schedule.documents) {
					if (slot.isLive === true && dayLive.value === undefined) {
						dayLive.value = true;
					} else if (slot.isLive === false && dayLive.value === undefined) {
						dayLive.value = false;
					}

					if (
						lastUpdated.time === undefined ||
						slot.$updatedAt > lastUpdated.time
					) {
						lastUpdated.time = slot.$updatedAt;
						lastUpdated.userId = slot.last_updated_userId;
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
						slot_start_time: slot.slot_start_time,
						slot_end_time: slot.slot_end_time,
						slot_status: slot.slot_status,
						appointmentId: slot.appointment_id,
						slotMadeLiveOn: appFormatDate(slot.madeLiveOn),
						$createdAt: slot.$createdAt,
						$id: slot.$id,
					});
				}

				if (dayMadeLiveOn.value !== undefined) {
					getTextDate(dayMadeLiveOn.value);
				}

				return c.json({
					data: slots,
					dayLive,
					lastUpdated,
					dayMadeLiveOn,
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
		try {
			const res = await databases.listDocuments(DATABASE_ID, SLOT_LENGTH_CID, [
				Query.equal("$id", SLOT_LENGTH_DOC_ID),
			]);

			return c.json({ data: res.documents[0] });
		} catch (error: any) {
			console.error("Error fetching slot length: ", error);
			return c.json(
				{ error: error.message || "Failed to fetch slot length" },
				500
			);
		}
	})
	.post(
		"/setslotlength",
		sessionMiddleware,
		zValidator("json", updateSlotLengthSchema),
		async (c) => {
			const databases = c.get("databases");
			const currentuser = c.get("currentuser");
			try {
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
			} catch (error: any) {
				console.error("Error setting slot length:", error);
				return c.json(
					{ error: error.message || "Failed to set slot length" },
					500
				);
			}
		}
	)
	.post(
		"/uploadschedule",
		sessionMiddleware,
		zValidator("json", uploadScheduleSchema),
		async (c) => {
			const databases = c.get("databases");

			const user = c.get("currentuser");

			const { slotsArr, applyWeekArr, saveType, applyType, scheduleDate } =
				c.req.valid("json");

			let res: any;

			try {
				if (applyType === ScheduleApplyType.entireWeek) {
					const uploadPromises = applyWeekArr
						.filter((date) => date !== "" && date.length !== 0)
						.map((date) => {
							slotsArr.map((slot, index) =>
								databases.createDocument(
									DATABASE_ID,
									SCHEDULE_CID,
									ID.unique(),
									{
										schedule_date: date,
										slot_start_time: slot.slot_start_time,
										slot_end_time: slot.slot_end_time,
										slot_number: index + 1,
										last_updated_userId: user.$id,
										made_live_on:
											saveType === ScheduleSaveType.saveLive
												? appFormatDate(new Date())
												: saveType === ScheduleSaveType.savePause && null,
										slot_status: "available",
										isLive:
											saveType === ScheduleSaveType.saveLive
												? true
												: saveType === ScheduleSaveType.savePause && false,
										appointment_id: "",
									}
								)
							);
						});

					res = await Promise.all(uploadPromises);

					console.log("Slots uploaded successfully for entire week");
					return c.json({
						message: "Slots uploaded successfully for entire week",
					});
				} else if (applyType === ScheduleApplyType.singleDay) {
					const uploadPromises = slotsArr.map((slot, index) =>
						databases.createDocument(DATABASE_ID, SCHEDULE_CID, ID.unique(), {
							schedule_date: scheduleDate,
							slot_start_time: slot.slot_start_time,
							slot_end_time: slot.slot_end_time,
							slot_number: index + 1,
							last_updated_userId: user.$id,
							made_live_on:
								saveType === ScheduleSaveType.saveLive
									? appFormatDate(new Date())
									: saveType === ScheduleSaveType.savePause && "",
							slot_status: "available",
							isLive:
								saveType === ScheduleSaveType.saveLive
									? true
									: saveType === ScheduleSaveType.savePause && false,
							appointment_id: "",
							booked_userId: "",
						})
					);

					res = await Promise.all(uploadPromises);

					console.log("Slot uploaded successfully for single day");
					return c.json({
						message: "Slot uploaded successfully for single day",
					});
				}
				return c.json({ data: res });
			} catch (error: any) {
				console.error("Error uploading schedule: ", error);
				return c.json(
					{ error: error.message || "Failed to upload schedule" },
					500
				);
			}
		}
	)
	.post(
		"/deletescheduleslot",
		sessionMiddleware,
		zValidator("json", slotDeleteSchema),
		async (c) => {
			const databases = c.get("databases");
			const { tbdArr } = c.req.valid("json");
			try {
				if (tbdArr.length < 1) return c.json({ message: "TBD array is empty" });

				const deletePromises = tbdArr
					.filter((entry) => entry.id !== "" && entry.id.length !== 0)
					.map((entry) =>
						databases.deleteDocument(DATABASE_ID, SCHEDULE_CID, entry.id)
					);

				await Promise.all(deletePromises);

				return c.json({ message: "Slots deleted successfully" });
			} catch (error: any) {
				console.error("Error deleting schedule slots:", error);
				return c.json(
					{ error: error.message || "Failed to delete schedule slots" },
					500
				);
			}
		}
	)
	.post(
		"/cleanschedulebydate",
		sessionMiddleware,
		zValidator("json", cleanScheduleByDateSchema),
		async (c) => {
			const databases = c.get("databases");

			const { dates } = c.req.valid("json");

			if (dates.length < 1)
				return c.json({ message: "TBD dates array is empty" });

			try {
				const fetchPromises = dates
					.filter((date) => date.length !== 0)
					.map((date) =>
						databases.listDocuments(DATABASE_ID, SCHEDULE_CID, [
							Query.equal("schedule_date", date),
						])
					);

				const results = await Promise.all(fetchPromises);

				const documentIds = results.flatMap(
					(result) => result.documents?.map((doc) => doc.$id) || []
				);

				if (documentIds.length === 0) {
					return c.json({
						success: true,
						message: "Nothing to clean",
					});
				}

				const deletePromises = documentIds.map(async (id) => {
					await databases.deleteDocument(DATABASE_ID, SCHEDULE_CID, id);
				});

				const deleteResults = await Promise.all(deletePromises);

				return c.json({
					success: true,
					message: "Cleaned successfully",
					deleteCount: deleteResults.length,
				});
			} catch (error: any) {
				console.error("Error cleaning schedule:", error);
				return c.json({
					error: error.message || "Failed to clean schedule",
					status: error.status,
				});
			}
		}
	)
	.get("/checkfutureschedule", sessionMiddleware, async (c) => {
		const databases = c.get("databases");

		const today = appFormatDate(new Date());

		const scheduleExists: { value: boolean | undefined } = { value: undefined };

		try {
			const res = await databases.listDocuments(DATABASE_ID, SCHEDULE_CID, [
				Query.greaterThanEqual("schedule_date", today),
			]);

			if (res.documents.length > 0) {
				scheduleExists.value = true;
			} else if (res.documents.length <= 0) {
				scheduleExists.value = false;
			}

			return c.json({ data: scheduleExists });
		} catch (error: any) {
			console.error("Error finding future schedule slots:", error);
			return c.json(
				{
					error: error.message || "Failed to check future schedule slots",
				},
				500
			);
		}
	})
	.post(
		"/checkissafetodelete",
		sessionMiddleware,
		zValidator("json", cleanScheduleByDateSchema),
		async (c) => {
			const databases = c.get("databases");

			const isSafeToDelete: { value: boolean | undefined } = {
				value: undefined,
			};

			const res = await databases.listDocuments(DATABASE_ID, SCHEDULE_CID, [
				Query.equal("slot_status", "booked"),
			]);

			if (res.documents.length > 0) {
				isSafeToDelete.value = false;
			} else if (res.documents.length === 0) {
				isSafeToDelete.value = true;
			}

			return c.json({ data: isSafeToDelete });
		}
	)
	.post(
		"/pauseschedule",
		zValidator("json", cleanScheduleByDateSchema),
		sessionMiddleware,
		async (c) => {
			const databases = c.get("databases");

			const { dates } = c.req.valid("json");

			if (dates.length < 1)
				return c.json({ message: "Pause dates array is empty" });

			try {
				const fetchPromises = dates
					.filter((date) => date.length !== 0)
					.map((date) =>
						databases.listDocuments(DATABASE_ID, SCHEDULE_CID, [
							Query.equal("schedule_date", date),
							Query.notEqual("slot_status", "booked"),
						])
					);

				const results = await Promise.all(fetchPromises);

				const documentIds = results.flatMap(
					(result) => result.documents?.map((doc) => doc.$id) || []
				);

				if (documentIds.length === 0) {
					return c.json({
						success: true,
						message: "Nothing to pause",
					});
				}

				const pausePromises = documentIds.map(async (id) => {
					await databases.updateDocument(DATABASE_ID, SCHEDULE_CID, id, {
						isLive: false,
					});
				});

				const pauseResults = await Promise.all(pausePromises);

				return c.json({
					success: true,
					message: "Cleaned successfully",
					deleteCount: pauseResults.length,
				});
			} catch (error: any) {
				console.error("Error pausing schedule:", error);
				return c.json({
					error: error.message || "Failed to pause schedule",
					status: error.status,
				});
			}
		}
	)
	.post(
		"/makeschedulelive",
		zValidator("json", cleanScheduleByDateSchema),
		sessionMiddleware,
		async (c) => {
			const databases = c.get("databases");

			const { dates } = c.req.valid("json");

			if (dates.length < 1)
				return c.json({ message: "Live dates array is empty" });

			try {
				const fetchPromises = dates
					.filter((date) => date.length !== 0)
					.map((date) =>
						databases.listDocuments(DATABASE_ID, SCHEDULE_CID, [
							Query.equal("schedule_date", date),
							Query.notEqual("slot_status", "booked"),
							Query.equal("isLive", false),
						])
					);

				const results = await Promise.all(fetchPromises);

				const documentIds = results.flatMap(
					(result) => result.documents?.map((doc) => doc.$id) || []
				);

				if (documentIds.length === 0) {
					return c.json({
						success: true,
						message: "Nothing to make live",
					});
				}

				const makeLivePromises = documentIds.map(async (id) => {
					await databases.updateDocument(DATABASE_ID, SCHEDULE_CID, id, {
						isLive: true,
					});
				});

				const makeLiveResults = await Promise.all(makeLivePromises);

				return c.json({
					success: true,
					message: "Cleaned successfully",
					deleteCount: makeLiveResults.length,
				});
			} catch (error: any) {
				console.error("Error making schedule live:", error);
				return c.json({
					error: error.message || "Failed to make schedule live",
					status: error.status,
				});
			}
		}
	);
export default app;

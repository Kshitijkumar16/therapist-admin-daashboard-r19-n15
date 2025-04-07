import {
	MeridiemEnum,
	ScheduleApplyType,
	ScheduleSaveType,
} from "@/constants/dashboard-index";
import { z } from "zod";

export const updateOffdaysSchema = z.object({
	offDays: z.array(
		z.object({
			day: z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]),
			offday: z.boolean(),
			id: z.string(),
		})
	),
});

export const workDaySchema = z.object({
	day: z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]),
	dayNumber: z.string(),
	month: z.enum([
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	]),
	relativity: z.enum(["past", "today", "future"]),
});

export const getSchedulesRequestSchema = z.array(z.string());

export const getSingleDayScheduleSchema = z.string();

export const updateSlotLengthSchema = z.number();

export const addSlotFormSchema = z.object({
	hour: z
		.string()
		.min(0, "Input a valid hour value.")
		.max(12, "Input a valid hour value."),
	minute: z
		.string()
		.min(0, "Input a valid minute value.")
		.max(59, "Input a valid minute value"),
});

export const uploadScheduleSchema = z.object({
	applyWeekArr: z.array(z.string()),
	saveType: z.nativeEnum(ScheduleSaveType),
	applyType: z.nativeEnum(ScheduleApplyType),
	slotsArr: z.array(
		z.object({
			slotLive: z.boolean(),
			slot_number: z.number().optional(),
			slot_start_time: z.string(),
			slot_end_time: z.string(),
			slot_status: z.enum(["booked", "available"]),
			bookedByUserName: z.string().optional(),
			appointmentId: z.string().optional(),
			slotMadeLiveOn: z.string().optional(),
			$createdAt: z.string().optional(),
			$id: z.string().optional(),
			localId: z.string().optional(),
		})
	),
	scheduleDate: z.string(),
});

export const slotDeleteSchema = z.object({
	tbdArr: z.array(z.object({ id: z.string() })),
});

export const cleanScheduleByDateSchema = z.object({
	dates: z.array(z.string()),
});

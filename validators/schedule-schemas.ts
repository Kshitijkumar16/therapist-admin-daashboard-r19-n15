import { z } from "zod";

export const updateOffdaysSchema = z.object({offDays: z.array(
	z.object({
		day: z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]),
		offday: z.boolean(),
		id: z.string(),
	})
)});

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

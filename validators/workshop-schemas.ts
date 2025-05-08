import { z } from "zod";

export const createWorkshopFormSchema = z.object({
	workshop_name: z
		.string()
		.min(3, "Name should be at least 3 characters long.")
		.max(100, "Name cannot be longer than 100 characters."),
	workshop_subtitle: z
		.string()
		.max(100, "Subtitle cannot be longer than 100 characters.")
		.optional(),
	workshop_nickname: z
		.string()
		.max(100, "Nickname cannot be longer than 100 characters.")
		.optional(),
	workshop_state: z.enum(["active", "archived", "upcoming"]),
	workshop_start_date: z.string() || z.date(),
	workshop_end_date: z.string(),
	money_type: z.enum(["paid", "free"]),
	workshop_fee: z.number().min(0, "Fee cannot be less than 0").optional(),
	workshop_description: z
		.string()
		.max(1000, "Description cannot be longer than 1000 characters.")
		.optional(),
	total_seats: z.number().min(1, "Workshop should at least have one seat"),
	workshop_address: z
		.string()
		.min(1, "Address cannot be empty.")
		.max(300, "Address cannot be longer than 300 characters."),
	address_link: z.string().optional(),
});

export const createWorkshopAPIschema = z.object({
	form: createWorkshopFormSchema,
	moneyType: z.enum(["free", "paid"]),
});

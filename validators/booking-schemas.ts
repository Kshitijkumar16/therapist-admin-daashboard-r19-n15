import { z } from "zod";

export const singleUserIDSchema = z.object({
	user_id: z.string().nonempty(),
});

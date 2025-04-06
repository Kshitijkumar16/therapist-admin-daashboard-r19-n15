import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.deleteScheduleSlot)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.deleteScheduleSlot)["$post"]
>;

export const useDeleteScheduleSlot = () => {
	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.deleteScheduleSlot["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Deleting schedule slot failed");
			}

			return data;
		},
	});

	return mutation;
};

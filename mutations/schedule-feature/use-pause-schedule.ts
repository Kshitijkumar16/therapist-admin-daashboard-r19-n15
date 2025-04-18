import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.pauseschedule)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.pauseschedule)["$post"]
>;

export const usePauseSchedule = () => {
	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.pauseschedule["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Pausing schedule failed");
			}

			return data;
		},
	});

	return mutation;
};

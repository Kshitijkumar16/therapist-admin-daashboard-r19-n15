import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.makeschedulelive)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.makeschedulelive)["$post"]
>;

export const useMakeScheduleLive = () => {
	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.makeschedulelive["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Making schedule live failed");
			}

			return data;
		},
	});

	return mutation;
};

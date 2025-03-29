import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.setslotlength)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.setslotlength)["$post"]
>;

export const useSetSlotLength = () => {
	const queryClient = useQueryClient();

	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.setslotlength["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Setting slot length failed");
			}

			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["getslotlength"] });
		},
	});

	return mutation;
};

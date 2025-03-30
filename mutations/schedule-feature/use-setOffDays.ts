import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.setoffdays)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.setoffdays)["$post"]
>;

export const useSetOffDays = () => {
	const queryClient = useQueryClient();

	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.setoffdays["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Setting off days failed");
			}

			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["getonlyoffdays", "getoffdaysweek",],
			});
		},
	});

	return mutation;
};

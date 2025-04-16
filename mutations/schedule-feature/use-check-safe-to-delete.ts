import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.checkissafetodelete)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.checkissafetodelete)["$post"]
>;

export const useCheckIsSafeToDelete = () => {
	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.checkissafetodelete["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Checking is safe to delete schedule failed");
			}

			return data;
		},
	});

	return mutation;
};

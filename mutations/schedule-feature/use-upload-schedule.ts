import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

import { client } from "@/lib/rpc";
import { useRouter } from "next/navigation";

type ResponseType = InferResponseType<
	(typeof client.api.schedule.uploadschedule)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.schedule.uploadschedule)["$post"]
>;

export const useUploadSchedule = () => {
	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.schedule.uploadschedule["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Upload schedule failed.");
			}

			return data;
		},
	});

	return mutation;
};

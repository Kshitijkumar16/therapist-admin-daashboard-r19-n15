import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { client } from "@/lib/rpc";
import { useRouter } from "next/router";

type ResponseType = InferResponseType<
	(typeof client.api.workshops.createnewworkshop)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.workshops.createnewworkshop)["$post"]
>;

export const useCreateWorkshop = () => {
	const queryClient = useQueryClient();

	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.workshops.createnewworkshop["$post"]({
				json,
			});
			const data = await response.json();

			console.log(JSON.stringify(data));

			if (!response.ok) {
				// Parse the error response to get details
				const errorData = await response.json();
				// Throw an error with the server's error message or fallback to status text
				throw new Error(
					JSON.stringify(errorData) ||
						response.statusText ||
						"Creating workshop failed"
				);
			}
			return data;
		},
		onError: (e) => {
			console.log(e);
		},
	});

	return mutation;
};

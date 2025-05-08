import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
	(typeof client.api.workshops.createworkshop)["$post"]
>;
type RequestType = InferRequestType<
	(typeof client.api.workshops.createworkshop)["$post"]
>;

export const useCreateWorkshop = () => {
	const mutation = useMutation<ResponseType, Error, RequestType>({
		mutationFn: async ({ json }) => {
			const response = await client.api.workshops.createworkshop["$post"]({
				json,
			});
			const data = await response.json();

			if (!response.ok) {
				throw new Error("Creating workshop failed");
			}

			return data;
		},
		onError: (e) => {
			console.log(e);
		},
	});

	return mutation;
};

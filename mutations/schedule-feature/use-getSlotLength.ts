import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

export const useGetSlotLength = () => {
	return useQuery({
		queryKey: ["getslotlength", "slotLength"],
		queryFn: async () => {
			const response = await client.api.schedule.getslotlength.$get();

			if (!response.ok) {
				throw new Error("Failed to fetch slot length");
			}

			const { data: slotDoc } = await response.json();

			return {
				slotDoc,
			};
		},
		retry: 3,
	});
};

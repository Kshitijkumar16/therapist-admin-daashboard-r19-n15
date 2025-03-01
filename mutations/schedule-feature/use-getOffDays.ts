import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

export const useGetOffdays = () => {
	const query = useQuery({
		queryKey: ["getoffdays"],
		queryFn: async () => {
			const response = await client.api.schedule.getoffdays.$get();

			if (!response.ok) {
				throw new Error("Failed to get off-days");
			}

			const { data } = await response.json();

			return data;
		},
		retry: 5,
	});

	return query;
};

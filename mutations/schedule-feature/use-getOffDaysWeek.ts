import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

export const useGetOffdaysWeek = () => {
	const query = useQuery({
		queryKey: ["getoffdaysweek"],
		queryFn: async () => {
			const response = await client.api.schedule.getoffdayweek.$get();

			if (!response.ok) {
				throw new Error("Failed to get off-days week");
			}

			const { data } = await response.json();

			return data;
		},
		retry: 3,
	});

	return query;
};

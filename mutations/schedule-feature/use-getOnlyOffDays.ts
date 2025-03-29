import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

export const useGetOnlyOffdays = () => {
	const query = useQuery({
		queryKey: ["getonlyoffdays"],
		queryFn: async () => {
			const response = await client.api.schedule.getonlyoffdays.$get();

			if (!response.ok) {
				throw new Error("Failed to get off-days");
			}

			const { data } = await response.json();

			return data;
		},
		retry: 3,
	});

	return query;
};

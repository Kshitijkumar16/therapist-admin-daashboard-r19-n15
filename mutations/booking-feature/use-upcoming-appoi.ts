import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

export const useUpcomingAppoi = () => {
	const query = useQuery({
		queryKey: ["latestappointment"],
		queryFn: async () => {
			const response = await client.api.booking.getlatestupcomingappointment.$get();

			if (!response.ok) {
				throw new Error("Failed to get latest appointment");
			}

			const { data } = await response.json();

			return data;
		},
	});

	return query;
};

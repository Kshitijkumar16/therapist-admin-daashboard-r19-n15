import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

export const useGetFutureSchedule = () => {
	const query = useQuery({
		queryKey: ["checkfutureschedule", "futureScheduleCheck"],
		queryFn: async () => {
			const response = await client.api.schedule.checkfutureschedule.$get();

			if (!response.ok) {
				throw new Error("Failed to get future schedule");
			}

			const { data } = await response.json();

			return data;
		},
		retry: 3,
	});

	return query;
};

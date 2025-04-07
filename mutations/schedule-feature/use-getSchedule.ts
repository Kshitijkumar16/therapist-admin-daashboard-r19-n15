import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

interface GetScheduleParams {
	workDates: string[];
}

export const useGetSchedules = ({ workDates }: GetScheduleParams) => {
	return useQuery({
		queryKey: ["getschedules", workDates],
		queryFn: async () => {
			const response = await client.api.schedule.getschedules.$post({
				json: workDates,
			});

			if (!response.ok) {
				throw new Error("Failed to fetch schedule");
			}

			const {
				data: scheduleArr,
				weekLive,
				lastUpdated,
				slotNumbers,
				weekMadeLiveOn,
			} = await response.json();

			return {
				scheduleArr,
				weekLive,
				lastUpdated,
				slotNumbers,
				weekMadeLiveOn,
			};
		},
		retry: 3,
		enabled: workDates && workDates.length > 0,
	});
};

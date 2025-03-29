import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

interface Props {
	date: string;
}

export const useGetSingleDaySchedule = ({ date }: Props) => {
	return useQuery({
		queryKey: ["getsingledayschedule", date],
		queryFn: async () => {
			const response = await client.api.schedule.getsingledayschedule.$post({
				json: date,
			});

			if (!response.ok) {
				throw new Error("Failed to fetch single day schedule");
			}

			const {
				data: slotsArr,
				dayLive,
				lastUpdated,
				dayMadeLiveOn,
				slotNumbers,
			} = await response.json();

			return {
				slotsArr,
				dayLive,
				lastUpdated,
				dayMadeLiveOn,
				slotNumbers,
			};
		},
		retry: 3,
		enabled: date !== "",
	});
};

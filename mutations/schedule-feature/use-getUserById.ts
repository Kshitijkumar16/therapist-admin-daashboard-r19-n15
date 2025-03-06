import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

interface Props {
	userId: string;
}

export const useGetUserById = ({ userId }: Props) => {
	return useQuery({
		queryKey: ["getuserbyId", userId],
		queryFn: async () => {
			const response = await client.api.schedule.getuserbyid.$get();

			if (!response.ok) {
				throw new Error("Failed to fetch current user by id");
			}

			const { data } = await response.json();
			return {
				data,
			};
		},
		retry: 3,
	});
};

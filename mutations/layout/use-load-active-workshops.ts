import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

export const useLoadActiveWorkshops = () => {
	const query = useQuery({
		queryKey: ["active-workshops"],
		queryFn: async () => {
			const response = await client.api.layout.loadactiveworkshops.$get();

			if (!response.ok) {
				throw new Error("Failed to load active workshops");
			}

			const { data } = await response.json();

			return data;
		},
		retry: 3,
	});

	return query;
};

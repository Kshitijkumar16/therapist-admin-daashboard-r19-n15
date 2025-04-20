import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

interface Props {
	workshoptabid: string;
}

export const useLoadWorkshopDetails = ({ workshoptabid }: Props) => {
	return useQuery({
		queryKey: ["loadworkshopdetails", workshoptabid],
		queryFn: async () => {
			const response = await client.api.workshops.loadworkshopdetails.$post({
				json: { tabId: workshoptabid },
			});

			if (!response.ok) {
				throw new Error("Failed to fetch schedule");
			}

			const { data } = await response.json();

			return { data };
		},
		retry: 3,
	});
};

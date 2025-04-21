import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/rpc";

interface Props {
	workshopid: string;
}

export const useLoadWorkshopDetails = ({ workshopid }: Props) => {
	return useQuery({
		queryKey: ["loadworkshopdetails", workshopid],
		queryFn: async () => {
			const response = await client.api.workshops.loadworkshopdetails.$post({
				json: { workshopid: workshopid },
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

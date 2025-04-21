import { DATABASE_ID, WORKSHOPS_CID } from "@/config";
import { createSessionClient } from "@/lib/appwrite";
import { Query } from "node-appwrite";

interface WorkshopDetailsProps {
	workshopid: string;
}

export const getWorkshopDetails = async ({
	workshopid,
}: WorkshopDetailsProps) => {
	try {
		const { databases, account } = await createSessionClient();

		const workshopDetails = await databases.listDocuments(
			DATABASE_ID,
			WORKSHOPS_CID,
			[Query.equal("$id", workshopid)]
		);

		return workshopDetails;
	} catch {
		return null;
	}
};

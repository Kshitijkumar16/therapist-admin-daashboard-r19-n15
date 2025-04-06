import { images } from "@/constants";
import {
	cn,
	getTotalSlotsInfo,
	setupEfficientTimeAgoUpdates,
	timeAgoString,
} from "@/lib/utils";
import { useGetSchedule } from "@/mutations/schedule-feature/use-getSchedule";
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { SlotType } from "@/types";
import { useGetSlotLength } from "@/mutations/schedule-feature/use-getSlotLength";
import { useGetUserById } from "@/mutations/schedule-feature/use-getUserById";
import { Circle } from "lucide-react";

interface ModifyScheduleStatsProps {
	slotsArr: SlotType[] | undefined;
	slotNumbers: { total: number; booked: number; available: number };
	lastUpdated:
		| {
				userId: string | undefined;
				time: string | undefined;
		  }
		| undefined;
	dayLive: { value: boolean | undefined } | undefined;
	madeLiveOn: { value: string | undefined } | undefined;
}

const ModifyScheduleStats = ({
	lastUpdated,
	slotsArr,
	dayLive,
	madeLiveOn,
	slotNumbers,
}: ModifyScheduleStatsProps) => {
	useEffect(() => {
		const cleanup = setupEfficientTimeAgoUpdates();
		return cleanup;
	}, []);

	const [lastUpdatedUserName, setLastUpdatedUserName] = useState<
		string | undefined
	>(undefined);

	const { data: slotLength, isPending: slotLengthPending } = useGetSlotLength();

	const { data: diffUser, isPending: diffUserPending } = useGetUserById({
		userId: lastUpdated?.userId!,
	});

	useEffect(() => {
		if (diffUserPending === false) {
			if (!diffUser) setLastUpdatedUserName("");

			setLastUpdatedUserName(diffUser?.data.name);

			console.log("name: " + lastUpdatedUserName);
		}
	}, [diffUserPending, diffUser]);

	return (
		<div className='w-full'>
			<div className=''>
				{slotLengthPending === true ? (
					<Skeleton className='h-[16px] rounded-[4px]' />
				) : (
					<p className='s-text flex items-center'>
						<Circle className='size-[12px] text-zinc-600 inline mr-3' />
						{`Slot length: ${slotLength?.slotDoc.value} minutes.`}
					</p>
				)}
			</div>

			<div className='mt-1'>
				{(diffUserPending === true || lastUpdatedUserName === undefined) && (
					<div className='s-text flex items-center'>
						<Circle className='size-[12px] text-zinc-600 inline mr-3' />
						<Skeleton className='h-[16px] rounded-[4px] w-[320px]' />
					</div>
				)}

				{diffUserPending === false && lastUpdatedUserName === "" && (
					<div>
						<p className='s-text flex items-center'>
							<Circle className='size-[12px] text-zinc-600 inline mr-3' />
							Cannot find the person who updated this last.
						</p>
					</div>
				)}

				{diffUserPending === false && lastUpdatedUserName !== "" && (
					<p className='s-text flex items-center'>
						<Circle className='size-[12px] text-zinc-600 inline mr-3' />
						Edited by&nbsp;
						<span className='underline capitalize decoration-zinc-800 underline-offset-4'>
							{lastUpdatedUserName}.
						</span>
					</p>
				)}
			</div>
		</div>
	);
};

export default ModifyScheduleStats;

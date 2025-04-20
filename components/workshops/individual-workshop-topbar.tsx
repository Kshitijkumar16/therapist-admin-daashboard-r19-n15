"use client";
import { icons, images } from "@/constants";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { cn, getTimeString } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { useLoadWorkshopDetails } from "@/mutations/workshops/use-load-workshop-details";

interface Props {
	workshoptabid: string;
}

const IndividualWorkshopTopbar = ({ workshoptabid }: Props) => {
	const { data: workshopData, isPending: detailsPending } =
		useLoadWorkshopDetails({ workshoptabid });

	const [timeString, setTimeString] = useState("");

	useEffect(() => {
		const interval = setInterval(() => {
			const currentDate = new Date();
			setTimeString(getTimeString(currentDate));
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className='w-full flex mt-[20px]'>
			<div className='flex items-center h-[60px] w-full'>
				<div className='h-[52px] w-full flex justify-between items-center'>
					<div className='flex h-full gap-[20px]'>
						<div className='flex justify-center items-center bg-zinc-950 h-full gap-3 pr-9 pl-6 rounded-full'>
							<Image
								src={icons.work}
								alt=''
								className='text-white/90 size-[24px]'
							/>
							<div className='b-text text-white rounded-full flex items-center capitalize'>
								Workshop :&nbsp;&nbsp;
								{detailsPending === true ? (
									<Skeleton className='inline h-[20px] rounded-[8px] w-[140px] translate-y-[1px] ml-1' />
								) : (
									workshopData?.data.workshop_name
								)}
							</div>
						</div>
					</div>

					<div className='h-full flex items-center gap-[20px]'>
						{timeString.length < 1 ? (
							<Skeleton className='h-[52px] w-[120px] rounded-full' />
						) : (
							<div className='bg-zinc-950 px-7 flex justify-center items-center h-full rounded-full'>
								<p className='b-text text-white whitespace-nowrap'>
									{timeString}
								</p>
							</div>
						)}
						<div className=''>
							<Link href={"/profile"}>
								<Image
									src={images.kshitij}
									alt=''
									className={cn(
										"h-[44px] w-[44px] object-cover object-center rounded-full border-2 border-transparent hover:border-white",
										"transition-colors duration-300 ease-in-out"
									)}
								/>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default IndividualWorkshopTopbar;

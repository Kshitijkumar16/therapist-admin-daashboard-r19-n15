"use client";
import { SlotLengths } from "@/constants/dashboard-index";
import { cn } from "@/lib/utils";
import { useGetSlotLength } from "@/mutations/schedule-feature/use-getSlotLength";
import { Skeleton } from "../ui/skeleton";
import { useEffect, useState } from "react";
import { SlotLengthValue } from "@/types";

import { useSetSlotLength } from "@/mutations/schedule-feature/use-setSlotLength";
import { CloudUpload, Loader } from "lucide-react";
import { toast } from "sonner";

const SlotLengthSetter = () => {
	const { data, isPending: loading } = useGetSlotLength();
	const { mutate, isPending: saving } = useSetSlotLength();

	const [selectedSlotValue, setSelectedSlotValue] =
		useState<SlotLengthValue>(null);

	useEffect(() => {
		if (data?.slotDoc) {
			setSelectedSlotValue(data.slotDoc.value);
		}
	}, [loading === false]);

	const updateSchedule = () => {
		mutate(
			{ json: selectedSlotValue! },
			{
				onSuccess: () => {
					toast.success("Slot time length updated.", {
						richColors: true,
						description: `Each slot will now be ${selectedSlotValue} minutes long.`,
						action: {
							label: "Okay",
							onClick: () => {
								console.log("okay");
							},
						},
					});
				},
			}
		);
	};

	return (
		<div className='flex justify-between'>
			<div className='flex gap-2 w-full'>
				{SlotLengths.map((slot) => (
					<div
						key={slot.value}
						className={cn("flex")}
					>
						{loading === true ? (
							<Skeleton className='h-[32px] w-[80px] rounded-[8px] ' />
						) : (
							<button
								onClick={() => {
									setSelectedSlotValue(slot.value);
								}}
								className='flex items-center group cursor-pointer'
							>
								<div
									className={cn(
										"border rounded-[8px] px-3 py-1",
										"transition-colors duration-300 ease-in-out",
										selectedSlotValue === slot.value
											? "border-white"
											: "border-zinc-800 group-hover:border-white"
									)}
								>
									<p
										className={cn(
											"text-[16px] font-mona font-light tracking-wide",
											"transition-colors duration-300 ease-in-out",
											selectedSlotValue === slot.value
												? "text-white"
												: "text-zinc-500 group-hover:text-white"
										)}
									>
										{slot.title}
									</p>
								</div>
							</button>
						)}
					</div>
				))}
			</div>
			<div className='flex w-full justify-end'>
				{loading === true ? (
					<Skeleton className='h-[32px] w-[80px] rounded-[8px]' />
				) : (
					<button
						onClick={() => {
							updateSchedule();
						}}
						disabled={data?.slotDoc.value === selectedSlotValue}
						className={cn(
							"disabled:opacity-40 border border-white bg-white h-[32px] px-3 py-1 rounded-[8px] flex items-center gap-2 disabled:cursor-default cursor-pointer"
						)}
					>
						<p className='font-mona tracking-wide text-[16px] text-black'>
							Save
						</p>
						{saving ? (
							<Loader className='inline stroke-1 text-black size-[20px] animate-spin' />
						) : (
							<CloudUpload className='inline text-black stroke-1 size-[20px]' />
						)}
					</button>
				)}
			</div>
		</div>
	);
};

export default SlotLengthSetter;

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogOverlay,
	DialogTitle,
} from "../ui/dialog";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { CircleMinusIcon } from "lucide-react";
import { ScheduleModalType } from "@/types";

const ModifyScheduleModalProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const router = useRouter();
	const searchParams = useSearchParams();

	const onOpenChange = () => {
		router.back();
	};

	const modalType = searchParams.get("type");

	var title: string = "Schedule";
	if (modalType === "modify") {
		title = "Modify schedule";
	} else if (modalType === "create") {
		title = "Create schedule";
	}

	return (
		<Dialog
			defaultOpen={true}
			open={true}
			onOpenChange={onOpenChange}
		>
			<DialogOverlay className='bg-black/70'>
				<DialogContent className='bg-black max-w-[720px] dc-container'>
					<DialogHeader className='dc-header'>
						<DialogTitle className={cn("dc-title")}>{title}</DialogTitle>
						<Button
							variant={"dcOutlineIcon"}
							className='group'
						>
							<p className='dc-outline-button-p'>close</p>
							<CircleMinusIcon className='group-hover:text-white text-zinc-600 h-[20px] w-[20px] translate-y-[1px]' />
							<span className='sr-only'>Close</span>
						</Button>
					</DialogHeader>
					<div className='dc-px'>{children}</div>
				</DialogContent>
			</DialogOverlay>
		</Dialog>
	);
};

export default ModifyScheduleModalProvider;

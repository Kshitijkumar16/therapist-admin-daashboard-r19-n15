"use client";

import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogOverlay, DialogTitle } from "./ui/dialog";
import { cn } from "@/lib/utils";

const modal = ({
	children,
	title,
	titleClasses,
}: {
	children: React.ReactNode;
	title: string;
	titleClasses?: string;
}) => {
	const router = useRouter();

	const onOpenChange = () => {
		router.back();
	};

	return (
		<Dialog
			defaultOpen={true}
			open={true}
			onOpenChange={onOpenChange}
		>
			<DialogOverlay className='opacity-50'>
				<DialogContent className='border-zinc-800 rounded-[24px]'>
					<DialogTitle className={cn("text-white", titleClasses)}>
						{title}
					</DialogTitle>
					{children}
				</DialogContent>
			</DialogOverlay>
		</Dialog>
	);
};

export default modal;

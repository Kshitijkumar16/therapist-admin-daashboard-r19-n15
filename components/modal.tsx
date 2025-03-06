"use client";

import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogOverlay, DialogTitle } from "./ui/dialog";

const modal = ({ children }: { children: React.ReactNode }) => {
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
			<DialogOverlay>
				<DialogContent>
					<DialogTitle className='text-white'>
						Modify schedule modal
					</DialogTitle>
					{children}
				</DialogContent>
			</DialogOverlay>
		</Dialog>
	);
};

export default modal;

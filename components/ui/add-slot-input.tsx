import * as React from "react";

import { cn } from "@/lib/utils";

const AddSlotInput = React.forwardRef<
	HTMLInputElement,
	React.ComponentProps<"input">
>(({ className, type, ...props }, ref) => {
	return (
		<input
			type={type}
			className={cn(
				"flex justify-center items-center text-center border border-zinc-800 w-[60px] rounded-[8px] h-[48px] bg-black caret-transparent placeholder:text-zinc-700",
				" selection:bg-transparent selection:text-white",
				"text-[24px] font-mona",
				"text-white",
				"transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white hover:bg-zinc-950 disabled:cursor-not-allowed disabled:opacity-50",
				"transition-colors duration-300 ease-in-out",
				"[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
				className
			)}
			ref={ref}
			{...props}
		/>
	);
});
AddSlotInput.displayName = "AddSlotInput";

export { AddSlotInput };

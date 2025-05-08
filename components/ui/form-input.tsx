import * as React from "react";

import { cn } from "@/lib/utils";

const FormInput = React.forwardRef<
	HTMLInputElement,
	React.ComponentProps<"input">
>(({ className, type, ...props }, ref) => {
	return (
		<input
			type={type}
			className={cn(
				"flex w-full px-4 rounded-full text-white placeholder:text-zinc-800 h-[44px] bg-transparent",
				"transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-transparent border border-transparent focus:border-zinc-400 border-zinc-800 disabled:cursor-not-allowed disabled:opacity-50",
				"[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
				className
			)}
			ref={ref}
			{...props}
		/>
	);
});
FormInput.displayName = "FormInput";

export { FormInput };

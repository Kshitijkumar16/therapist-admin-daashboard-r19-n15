import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				dcOutlineIcon:
					"py-2 pl-4 pr-2 border rounded-[8px] transition-colors duration-200 ease-in-out active:border-white border-zinc-900 hover:border-white flex items-center gap-2",
				dcOutline:
					"py-2 px-4 border rounded-[8px] transition-colors duration-200 ease-in-out active:border-zinc-900 border-zinc-900 hover:border-white flex items-center gap-2",
				whiteIcon: "",
				white:
					"py-2 px-4 border rounded-[8px] transition-colors duration-200 ease-in-out active:border-white border-transparent hover:border-white bg-white hover:bg-black flex items-center gap-2",
				link: "text-primary underline-offset-4 hover:underline",
			},
		},
		defaultVariants: {
			variant: "dcOutlineIcon",
		},
	}
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : "button";
		return (
			<Comp
				className={cn(buttonVariants({ variant, className }))}
				ref={ref}
				{...props}
			/>
		);
	}
);
Button.displayName = "Button";

export { Button, buttonVariants };

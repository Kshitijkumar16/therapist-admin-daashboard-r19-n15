"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { ScheduleModalType } from "@/types";

interface LinkProps {
	scheduleModalType?: ScheduleModalType;
	href: string;
	children: React.ReactNode;
	className?: string;
}

interface generateLinkProps {
	href: string;
	scheduleModalType: ScheduleModalType | undefined;
}

const CustomLink = ({
	href,
	children,
	className,
	scheduleModalType,
}: LinkProps) => {
	const [isClicked, setIsClicked] = useState(false);

	const pathName = usePathname();

	useEffect(() => {
		setIsClicked(false);
	}, [pathName]);

	const generateLink = ({
		href,
		scheduleModalType,
	}: generateLinkProps): string => {
		var link: string = href;
		console.log("Before: " + link);
		console.log("param: " + scheduleModalType);

		if (scheduleModalType !== undefined) {
			link = `${href}?type=${scheduleModalType}`;

			console.log("After: " + link);
		}

		return link;
	};

	return (
		<Link
			href={generateLink({ href, scheduleModalType })}
			onClick={() => setIsClicked(true)}
			className={cn(
				"flex items-center gap-2 border border-zinc-800 hover:border-zinc-300 py-2 pl-3 pr-4 rounded-[8px]",
				"transition-colors duration-200 ease-in-out",
				isClicked ? "opacity-70 pointer-events-none cursor-not-allowed" : "",
				className
			)}
		>
			{isClicked === true ? (
				<Loader className='inline stroke-1 dc-icon animate-spin' />
			) : (
				<Plus className='inline stroke-1 dc-icon' />
			)}
			{children}
		</Link>
	);
};

export default CustomLink;

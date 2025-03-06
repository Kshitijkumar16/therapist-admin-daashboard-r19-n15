"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { Loader, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useGetUserById } from "@/mutations/schedule-feature/use-getUserById";
import { usePathname } from "next/navigation";

interface PrefetchingLinkProps {
	href: string;
	children: React.ReactNode;
	className?: string;
}

const PrefetchingLink = ({
	href,
	children,
	className,
}: PrefetchingLinkProps) => {
	const [isClicked, setIsClicked] = useState(false);

	const pathName = usePathname();

	useEffect(() => {
		setIsClicked(false);
	}, [pathName]);

	return (
		<Link
			href={href}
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

export default PrefetchingLink;

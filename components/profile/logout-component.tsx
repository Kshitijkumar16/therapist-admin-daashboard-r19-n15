"use client";

import { useLogout } from "@/mutations/auth-feature/use-logout";
import { Loader, LogOut } from "lucide-react";

const LogoutComponent = () => {
	const { mutate: logout, isPending: loggingout } = useLogout();

	const handleLogout = () => {
		logout();
	};

	return (
		<div className=''>
			<button
				onClick={() => {
					handleLogout();
				}}
				className='cursor-pointer border border-red-900 px-5 py-2 rounded-full hover:bg-red-950/30'
			>
				<p className='b-text text-red-600'>Logout</p>
				{loggingout === true ? (
					<Loader className='inline stroke-1 text-red-500 size-[20px] animate-spin' />
				) : (
					<LogOut className='text-red-600' />
				)}
			</button>
		</div>
	);
};

export default LogoutComponent;

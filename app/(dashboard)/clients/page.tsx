import ClientTopbar from "@/components/clients/client-topbar";
import React from "react";

const ClientPage = () => {
	return (
		<div className=''>
			<ClientTopbar />
			<div className='h-[20px]' />
			<div className='h-screen'></div>
		</div>
		// <div className='flex flex-col space-y-[20px]'>
		// 	<p className='text-white text-2xl'>
		// 		1. Current ongoing appointment client
		// 	</p>
		// 	<p className='text-white text-2xl'>2. Search clients (side)</p>
		// 	<p className='text-white text-2xl'>
		// 		3. Clients stats
		// 	</p>
		// 	<p className='text-white text-2xl'>
		// 		4. Recent appointment clients (side)
		// 	</p>
		// </div>
	);
};

export default ClientPage;

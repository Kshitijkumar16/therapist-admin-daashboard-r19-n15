import TeamTopbar from "@/components/team/team-topbar";
import React from "react";

const TeamPage = () => {
	return (
		<div className=''>
			<TeamTopbar />
			<div className='h-[20px]' />
			<div className='h-screen'></div>
		</div>
		// <div className='flex flex-col space-y-[20px]'>
		// 	<p className='text-white text-2xl'>1. See team members</p>
		// 	<p className='text-white text-2xl'>
		// 		2. Change team member access & management
		// 	</p>
		// </div>
	);
};

export default TeamPage;

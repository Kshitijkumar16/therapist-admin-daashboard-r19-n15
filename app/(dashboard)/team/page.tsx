import React from "react";

type Props = {};

const TeamPage = (props: Props) => {
	return (
		<div className='flex flex-col space-y-[20px]'>
			<p className='text-white text-2xl'>1. See team members</p>
			<p className='text-white text-2xl'>
				2. Change team member access & management
			</p>
		</div>
	);
};

export default TeamPage;

import React from "react";

type Props = {};

const SettingsPage = (props: Props) => {
	return (
		<div className='flex flex-col space-y-[20px]'>
			<p className='text-white text-2xl'>1. Frontend settings</p>
			<p className='text-white text-2xl'>2. Special offer</p>
		</div>
	);
};

export default SettingsPage;

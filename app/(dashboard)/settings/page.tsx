import SettingsTopbar from "@/components/settings/settings-topbar";
import React from "react";

const SettingsPage = () => {
	return (
		<div className=''>
			<SettingsTopbar />
			<div className='h-[20px]' />
			<div className='h-screen'></div>
		</div>
		// <div className='flex flex-col space-y-[20px]'>
		// 	<p className='text-white text-2xl'>1. Frontend settings</p>
		// 	<p className='text-white text-2xl'>2. Special offer</p>
		// </div>
	);
};

export default SettingsPage;

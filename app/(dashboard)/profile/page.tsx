import LogoutComponent from "@/components/profile/logout-component";
import ProfileTopbar from "@/components/profile/profile-topbar";
import React from "react";

const ProfilePage = () => {
	return (
		<div className=''>
			<ProfileTopbar />
			<div className='h-[20px]' />
			<div className='h-screen'>
				<LogoutComponent />
			</div>
		</div>
	);
};

export default ProfilePage;

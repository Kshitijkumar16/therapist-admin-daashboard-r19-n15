import { Clock } from "lucide-react";
import React from "react";

const TodaysAppointments = () => {
	return (
		<div className='dc-container flex flex-grow group bg-black items-start h-[480px]'>
			<div className='dc-header w-full'>
				<div className='dc-icon-div'>
					<Clock className='dc-icon' />
					<p className='dc-title'>Today's schedule</p>
				</div>
			</div>
		</div>
	);
};

export default TodaysAppointments;

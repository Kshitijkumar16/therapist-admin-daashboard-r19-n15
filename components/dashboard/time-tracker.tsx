import { Timer } from "lucide-react";
import React from "react";

const TimeTracker = () => {
	return (
		<div className='w-[320px] group dc-container dc-px bg-black'>
			<div className='dc-header'>
				<div className='dc-icon-div'>
					<Timer className='dc-icon' />
					<p className='dc-title'>Time Tracker</p>
				</div>
			</div>
		</div>
	);
};

export default TimeTracker;

"use client";

import { useGetOffdays } from "@/mutations/schedule-feature/use-getOffDays";

const OffdaysSetter = () => {
	const { data: offDaysData } = useGetOffdays();

	return (
		<div className='sub-container'>
			<div className='flex items-center gap-3'>
				<p className='s-text'>Your recharge days: </p>
				<div className='flex justify-center items-center gap-2'>
					{offDaysData?.documents.map((day) => (
						<div
							key={day.day}
							className='px-5 py-2 rounded-[8px] flex justify-center sub-container items-center '
						>
							<p className='capitalize b-text text-white leading-none'>
								{day.day}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default OffdaysSetter;

const ModifySchedule = ({
	params,
}: {
	params: { userid: string; sdate: string };
}) => {
	return (
		<div className='dc-px'>
			<div className=''>
				<p className='heading text-white'>{params.sdate}</p>
			</div>
		</div>
	);
};

export default ModifySchedule;

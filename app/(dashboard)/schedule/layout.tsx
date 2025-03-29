const schedulePageLayout = ({
	children,
	createmodifydrawer,
	restdaysmodal,
}: {
	children: React.ReactNode;
	createmodifydrawer: React.ReactNode;
	restdaysmodal: React.ReactNode;
}) => {
	return (
		<div>
			{children}
			<div className='absolute'>{createmodifydrawer}</div>
			<div className='absolute'>{restdaysmodal}</div>
		</div>
	);
};

export default schedulePageLayout;

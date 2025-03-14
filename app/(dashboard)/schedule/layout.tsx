const schedulePageLayout = ({
	children,
	createmodifydrawer,
}: {
	children: React.ReactNode;
	createmodifydrawer: React.ReactNode;
}) => {
	return (
		<div>
			{children}
			<div className='absolute'>{createmodifydrawer}</div>
		</div>
	);
};

export default schedulePageLayout;

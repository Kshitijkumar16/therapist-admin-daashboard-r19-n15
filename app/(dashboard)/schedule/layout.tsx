const schedulePageLayout = ({
	children,
	createmodifymodal,
}: {
	children: React.ReactNode;
	createmodifymodal: React.ReactNode;
}) => {
	return (
		<div>
			{children}
			<div className='absolute'>{createmodifymodal}</div>
		</div>
	);
};

export default schedulePageLayout;

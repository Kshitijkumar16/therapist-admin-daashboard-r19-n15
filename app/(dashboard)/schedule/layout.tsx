const schedulePageLayout = ({
	children,
	createmodifymodal,
}: {
	children: React.ReactNode;
	createmodifymodal: React.ReactNode;
}) => {
	return (
		<div>
			{createmodifymodal}
			{children}
		</div>
	);
};

export default schedulePageLayout;

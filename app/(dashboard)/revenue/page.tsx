import RevenueTopbar from "@/components/revenue/revenue-topbar";

const RevenuePage = () => {
	return (
		<div className=''>
			<RevenueTopbar />
			<div className='h-[20px]' />
			<div className='h-screen'></div>
		</div>
		// <div className='flex flex-col space-y-[20px]'>
		// 	<p className='text-white text-2xl'>
		// 		1. Stats (revenue) [week, month, quarter, year]
		// 	</p>
		// 	<p className='text-white text-2xl'>2. Chart " " " "</p>
		// </div>
	);
};

export default RevenuePage;

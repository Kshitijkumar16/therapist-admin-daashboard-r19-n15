import { cn } from "@/lib/utils";
import { Skeleton } from "../ui/skeleton";

const SkeletonSchedule = () => {
	return (
		<div className='dc-container'>
			<div className='flex flex-col gap-5'>
				{Array(5)
					.fill(null)
					.map((_, index) => (
						<div
							key={index}
							className={cn("flex")}
						>
							<div
								className={cn(
									"w-[200px] flex flex-col items-center justify-center "
								)}
							>
								<Skeleton className='w-[44px] h-[20px] rounded-[8px]' />
								<Skeleton
									className={cn("w-[52px] h-[48px] rounded-[12px] mt-7")}
								/>
								<Skeleton className='w-[72px] h-[20px] rounded-[8px] mt-3' />
							</div>

							<div className='w-full'></div>
						</div>
					))}
			</div>
		</div>
	);
};

export default SkeletonSchedule;

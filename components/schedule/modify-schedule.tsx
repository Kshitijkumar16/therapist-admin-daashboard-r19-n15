"use client";
import { CalendarDays, MinusCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { useModifyScheduleDrawer } from "@/hooks/schedule/use-modify-schedule-drawer";

interface ModifyScheduleProps {
	params: { userid: string; sdate: string };
}

const EXIT_DURATION = 300; // in milliseconds

const ModifySchedule = ({ params }: ModifyScheduleProps) => {
	const searchParams = useSearchParams();

	const { setDrawer } = useModifyScheduleDrawer();

	const router = useRouter();

	const exit = () => {
		setDrawer(false);
		setTimeout(() => {
			router.back();
		}, EXIT_DURATION);
	};

	var title = "Schedule";
	const typeOfDrawer = searchParams.get("type");

	if (typeOfDrawer === "create") {
		title = "Create Schedule";
	} else if (typeOfDrawer === "modify") {
		title = "Modify Schedule";
	}

	return (
		<div className='min-w-[360px]'>
			<div className='dc-header'>
				<div className='dc-icon-div'>
					<CalendarDays className='dc-icon' />
					<p className='dc-title'>{title}</p>
				</div>
				<div className=''>
					<button
						onClick={exit}
						className='group'
					>
						<div className='flex items-center gap-2'>
							<p
								className={cn(
									"b-text text-zinc-600 group-hover:text-white",
									"transition-all duration-200 ease-in-out"
								)}
							>
								close
							</p>
							<MinusCircle
								className={cn(
									"stroke-1 text-zinc-600 size-[16px] translate-y-[1px] group-hover:text-white",
									"transition-all duration-200 ease-in-out"
								)}
							/>
						</div>
					</button>
				</div>
			</div>

			<div className='w-[700px]'>
				<p className='heading text-white'>{params.sdate}</p>
			</div>

			<div className={cn("my-5 mb-10 flex items-end gap-3")}>
				<p className={cn("font-mona text-[52px] leading-none text-white")}>
					{}
				</p>
				<div className=''>
					<p className='b-text text-white capitalize w-[44px]'>{}</p>
					<p className='s-text capitalize'>{}</p>
				</div>
			</div>
		</div>
	);
};

export default ModifySchedule;

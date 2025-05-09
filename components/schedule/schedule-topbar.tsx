"use client";
import { icons, images } from "@/constants";
import { useCollapseSidebar } from "@/hooks/layout/use-collapse-sidebar";
import { cn, getDateString, getTimeString } from "@/lib/utils";
import { useCurrent } from "@/mutations/auth-feature/use-current-user";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useWeekOffset } from "@/hooks/schedule/use-weekoffset";

const ScheduleTopbar = () => {
	const { weekOffset, incOffset, decOffset } = useWeekOffset();

	const goToNextWeek = () => {
		incOffset();
	};

	// change week offset
	const goToPreviousWeek = () => {
		decOffset();
	};

	return (
		<div className='w-full flex mt-[20px]'>
			<div className='flex items-center h-[60px] w-full'>
				<div className='h-[52px] w-full flex justify-between items-center'>
					<div className='flex h-full gap-[20px]'>
						<div className='flex justify-center items-center bg-zinc-950 h-full gap-3 pr-9 pl-6 rounded-full'>
							<Image
								src={icons.calendar}
								alt=''
								className='text-white/90 size-[24px]'
							/>
							<p className='b-text text-white rounded-full'>Schedule</p>
						</div>
					</div>

					<div className='h-full flex items-center gap-[20px]'>
						<div className='flex gap-3'>
							<button
								onClick={goToPreviousWeek}
								disabled={weekOffset === 0}
								className='pr-7 pl-4 rounded-full bg-zinc-950 flex items-center h-[52px] gap-3 disabled:opacity-30 disabled:cursor-default cursor-pointer'
							>
								<ChevronLeft className='dc-icon' />
								<p className='b-text text-white font-light'>Prev week</p>
							</button>
							<button
								onClick={goToNextWeek}
								className='pr-4 pl-7 rounded-full bg-zinc-950 flex items-center h-[52px] gap-3 cursor-pointer'
							>
								<p className='b-text text-white font-light'>Next week</p>
								<ChevronRight className='dc-icon' />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ScheduleTopbar;

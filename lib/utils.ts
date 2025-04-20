import { MeridiemEnum, monthNames } from "@/constants/dashboard-index";
import {
	ShortDayType,
	ShortMonthType,
	RelativeToToday,
	LongMonthType,
	LongDayType,
	ScheduleArrayType,
	SlotType,
	MeridiemType,
} from "@/types";
import { clsx, type ClassValue } from "clsx";
import { ControllerRenderProps } from "react-hook-form";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// used in schedule generation
export const twoDigitDate = (dayNumber: number): string => {
	var stringDayNumber: string = "";
	if (dayNumber < 10) {
		stringDayNumber = "0" + String(dayNumber);
	} else {
		stringDayNumber = String(dayNumber);
	}

	return stringDayNumber;
};

// used in schedule generation
export const getShortMonthName = (monthNumber: number): ShortMonthType => {
	const monthMap: Record<number, ShortMonthType> = {
		0: "jan",
		1: "feb",
		2: "mar",
		3: "apr",
		4: "may",
		5: "jun",
		6: "jul",
		7: "aug",
		8: "sep",
		9: "oct",
		10: "nov",
		11: "dec",
	};
	return monthMap[monthNumber];
};

export const getLongMonthName = (monthNumber: number): LongMonthType => {
	const monthMap: Record<number, LongMonthType> = {
		0: "january",
		1: "february",
		2: "march",
		3: "april",
		4: "may",
		5: "june",
		6: "july",
		7: "august",
		8: "september",
		9: "october",
		10: "november",
		11: "december",
	};
	return monthMap[monthNumber];
};

// used in schedule generation
export const getShortDayName = (dayNumber: number): ShortDayType => {
	const dayMap: Record<number, ShortDayType> = {
		0: "sun",
		1: "mon",
		2: "tue",
		3: "wed",
		4: "thu",
		5: "fri",
		6: "sat",
	};
	return dayMap[dayNumber];
};

export const getLongDayName = (dayNumber: number): LongDayType => {
	const dayMap: Record<number, LongDayType> = {
		0: "sunday",
		1: "monday",
		2: "tuesday",
		3: "wednesday",
		4: "thursday",
		5: "friday",
		6: "saturday",
	};

	return dayMap[dayNumber] || "Invalid day number";
};
export const getLongDayFromShort = (day: ShortDayType): LongDayType => {
	const dayMap: Record<ShortDayType, LongDayType> = {
		sun: "sunday",
		mon: "monday",
		tue: "tuesday",
		wed: "wednesday",
		thu: "thursday",
		fri: "friday",
		sat: "saturday",
	};

	return dayMap[day] || "Invalid day number";
};

// used in topbar
export const getTimeString = (date: Date): string => {
	let hours = date.getHours();
	const ampm = hours >= 12 ? "PM" : "AM";

	hours = hours % 12;
	hours = hours ? hours : 12;

	const hoursStr = hours.toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");
	const seconds = date.getSeconds().toString().padStart(2, "0");

	return `${hoursStr}:${minutes} ${ampm}`;
};

// used in topbar
export const getDateString = (date: Date): string => {
	const daysOfWeek = [
		"sunday",
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
	];
	const months = [
		"jan",
		"feb",
		"mar",
		"apr",
		"may",
		"jun",
		"jul",
		"aug",
		"sep",
		"oct",
		"nov",
		"dec",
	];
	const dayName = daysOfWeek[date.getDay()];
	const day = date.getDate().toString().padStart(2, "0");
	const month = months[date.getMonth()];
	return `${dayName}, ${day} ${month}`;
};

//
export const getTextDate = (date: string): string => {
	const appwriteDate = new Date(date);
	const month = monthNames[appwriteDate.getMonth()];
	const day = String(appwriteDate.getDate()).padStart(2, "0");
	const year = appwriteDate.getFullYear();

	return `${month} ${day}, ${year}`;
};

export const getDropdownDate = (date: string) => {
	const appwriteDate = new Date(date);
	const month = monthNames[appwriteDate.getMonth()];
	const dayNumber = String(appwriteDate.getDate()).padStart(2, "0");
	const day = getLongDayName(appwriteDate.getDay());

	return `${day}, ${month} ${dayNumber}`;
};

// used in schedule generation
export const generateWeekDays = (offset: number): Date[] => {
	const today = new Date();
	const currentDay = today.getDay();

	const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
	const calcMonday = new Date(today);
	calcMonday.setDate(today.getDate() + mondayOffset);

	calcMonday.setDate(calcMonday.getDate() + offset * 7);

	const days: Date[] = [];

	for (let i = 0; i < 7; i++) {
		const day = new Date(calcMonday);
		day.setDate(calcMonday.getDate() + i);

		if (day < today) {
			console.log("past day");
		} else {
			days.push(day);
		}
	}

	return days;
};

// used in schedule generation
export const checkRelativity = (dateNumber: number): RelativeToToday => {
	var temp: RelativeToToday = "past";
	if (new Date().getDate() < dateNumber) temp = "future";
	if (new Date().getDate() === dateNumber) temp = "today";
	if (new Date().getDate() > dateNumber) temp = "past";
	return temp;
};

// used everywhere
export const appFormatDate = (incoming: Date | null): string => {
	if (!incoming) return ``;

	const date = new Date(incoming);

	const year = date.getFullYear();
	// to adjust 0 value for January, make it 1
	const month = 1 + date.getMonth();
	const day = date.getDate();
	return `${year}-${month}-${day}`;
};

export const extractAppTime = (incoming: string): string => {
	const date = new Date(incoming);

	let meridien;

	let hours = date.getHours();
	let minutes = date.getMinutes();

	if (hours >= 12) {
		meridien = MeridiemEnum.PM;
		if (hours !== 12) {
			hours = hours - 12;
		}
	} else {
		meridien = MeridiemEnum.AM;
	}

	const formattedhours = hours.toString().padStart(2, "0");
	const formattedminutes = minutes.toString().padStart(2, "0");

	return `${formattedhours}:${formattedminutes} ${meridien}`;
};

export const timeAgoString = (dateTimeString: string | Date): string => {
	// Convert input to Date object
	const date =
		typeof dateTimeString === "string"
			? new Date(dateTimeString)
			: dateTimeString;
	const now = new Date();

	// Format the time part (HH:MM)
	const hours = date.getHours().toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");
	const timeString = `${hours}:${minutes}`;

	// Calculate time difference in seconds
	const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

	// Convert to appropriate unit
	if (diffInSeconds < 60) {
		return `${diffInSeconds} second${
			diffInSeconds !== 1 ? "s" : ""
		} ago at ${timeString}`;
	}

	const diffInMinutes = Math.floor(diffInSeconds / 60);
	if (diffInMinutes < 60) {
		return `${diffInMinutes} minute${
			diffInMinutes !== 1 ? "s" : ""
		} ago at ${timeString}`;
	}

	const diffInHours = Math.floor(diffInMinutes / 60);
	if (diffInHours < 24) {
		return `${diffInHours} hour${
			diffInHours !== 1 ? "s" : ""
		} ago at ${timeString}`;
	}

	const diffInDays = Math.floor(diffInHours / 24);
	if (diffInDays < 30) {
		return `${diffInDays} day${
			diffInDays !== 1 ? "s" : ""
		} ago at ${timeString}`;
	}

	const diffInMonths = Math.floor(diffInDays / 30);
	if (diffInMonths < 12) {
		return `${diffInMonths} month${
			diffInMonths !== 1 ? "s" : ""
		} ago at ${timeString}`;
	}

	const diffInYears = Math.floor(diffInMonths / 12);
	return `${diffInYears} year${
		diffInYears !== 1 ? "s" : ""
	} ago at ${timeString}`;
};

function getOptimalUpdateInterval(timestamp: Date): number {
	const now = new Date();
	const diffInSeconds = Math.floor(
		(now.getTime() - timestamp.getTime()) / 1000
	);

	// Adaptive intervals based on current time difference
	if (diffInSeconds < 60) {
		// Under a minute: Update every second for real-time feel
		return 1000;
	} else if (diffInSeconds < 3600) {
		// Under an hour: Update every minute
		return 60 * 1000;
	} else if (diffInSeconds < 86400) {
		// Under a day: Update every 10 minutes
		return 10 * 60 * 1000;
	} else {
		// Over a day: Update once per hour
		return 60 * 60 * 1000;
	}
}

/**
 * Sets up efficient time-ago updates for the page
 * Dynamically adjusts update frequency based on each timestamp's age
 * @returns Cleanup function
 */
export function setupEfficientTimeAgoUpdates(): () => void {
	const timers: { [key: string]: NodeJS.Timeout } = {};

	// Update a specific element
	const updateElement = (element: Element) => {
		const elementId = element.getAttribute("data-time-id");
		const dateTimeString = element.getAttribute("data-time-ago");

		if (!elementId || !dateTimeString) return;

		// Clear existing timer if any
		if (timers[elementId]) {
			clearTimeout(timers[elementId]);
		}

		// Update the text
		const timestamp = new Date(dateTimeString);
		element.textContent = timeAgoString(timestamp);

		// Schedule next update with optimal interval
		const nextUpdateTime = getOptimalUpdateInterval(timestamp);
		timers[elementId] = setTimeout(
			() => updateElement(element),
			nextUpdateTime
		);
	};

	// Initial setup for all elements
	const setupAllElements = () => {
		const timeElements = document.querySelectorAll("[data-time-ago]");

		timeElements.forEach((element, index) => {
			// Ensure each element has a unique ID
			if (!element.getAttribute("data-time-id")) {
				element.setAttribute("data-time-id", `time-ago-${index}`);
			}
			updateElement(element);
		});
	};

	// Set up mutation observer to handle dynamically added elements
	const observer = new MutationObserver((mutations) => {
		mutations.forEach((mutation) => {
			if (mutation.type === "childList") {
				mutation.addedNodes.forEach((node) => {
					if (node.nodeType === 1) {
						// Element node
						const element = node as Element;
						// Check if it's a time-ago element
						if (element.hasAttribute("data-time-ago")) {
							updateElement(element);
						}
						// Check children too
						element.querySelectorAll("[data-time-ago]").forEach((child) => {
							updateElement(child);
						});
					}
				});
			}
		});
	});

	// Start observation
	observer.observe(document.body, { childList: true, subtree: true });

	// Initial setup
	setupAllElements();

	// Return cleanup function
	return () => {
		observer.disconnect();
		// Clear all timers
		Object.values(timers).forEach((timer) => clearTimeout(timer));
	};
}

export const getTotalSlotsInfo = (
	scheduleArr: ScheduleArrayType[]
): { total: number; booked: number; available: number } => {
	const slotNumbers: { total: number; booked: number; available: number } = {
		total: 0,
		booked: 0,
		available: 0,
	};

	for (const day of scheduleArr) {
		if (day.slots.length > 0) {
			slotNumbers.total += day.slots.length;
			slotNumbers.booked += day.slots.filter(
				(slot) => slot.slot_status === "booked"
			).length;
			slotNumbers.available += day.slots.filter(
				(slot) => slot.slot_status === "available"
			).length;
		}
	}

	return slotNumbers;
};

export const scheduleHeaderString = (workDates: string[]): string => {
	if (!workDates || workDates.length === 0) {
		return "";
	}

	const firstDay = workDates[0];
	const lastDay = workDates[workDates.length - 1];

	const firstDate = firstDay.split("-")[2];
	const lastDate = lastDay.split("-")[2];

	const firstMonth = firstDay.split("-")[1];
	const lastMonth = lastDay.split("-")[1];

	if (workDates.length === 1) {
		return `${getLongMonthName(Number(firstMonth) - 1)} ${twoDigitDate(
			Number(firstDate)
		)}`;
	}

	if (firstMonth === lastMonth) {
		return `${getLongMonthName(Number(firstMonth) - 1)} ${twoDigitDate(
			Number(firstDate)
		)} - ${twoDigitDate(Number(lastDate))}`;
	} else {
		return `${getLongMonthName(Number(firstMonth) - 1)} ${twoDigitDate(
			Number(firstDate)
		)} - ${getLongMonthName(Number(lastMonth) - 1)} ${twoDigitDate(
			Number(lastDate)
		)}`;
	}
};

export const getSingleDaySlotNumbers = (
	slotArr: SlotType[]
): { total: number; booked: number; available: number } => {
	const slotNumbers: { total: number; booked: number; available: number } = {
		total: 0,
		booked: 0,
		available: 0,
	};

	if (slotArr.length < 1) {
		return slotNumbers;
	}

	for (const slot of slotArr) {
		slotNumbers.total += 1;

		if (slot.slot_status === "booked") {
			slotNumbers.booked += 1;
		} else if (slot.slot_status === "available") {
			slotNumbers.available += 1;
		}
	}
	return slotNumbers;
};

export const calcStartandEndTime = ({
	shour,
	sminute,
	meridien,
	slotLength,
}: {
	shour: string;
	sminute: string;
	meridien: MeridiemEnum;
	slotLength: number;
}): { startTime: string; endTime: string } => {
	const hour = Number(shour);
	const minute = Number(sminute);

	// Format hours and minutes with leading zeros if needed
	const formattedStartHour = hour < 10 ? `0${hour}` : `${hour}`;
	const formattedStartMinute = minute < 10 ? `0${minute}` : `${minute}`;

	// Create start time string
	const startTime = `${formattedStartHour}:${formattedStartMinute} ${meridien}`;

	// Calculate end time
	let endHour = hour;
	let endMinute = minute + slotLength;
	let endMeridien = meridien;

	// Handle minute overflow
	if (endMinute >= 60) {
		endHour += Math.floor(endMinute / 60);
		endMinute = endMinute % 60;
	}

	// for PM
	if (hour === 12 && meridien === MeridiemEnum.PM) {
		if (endHour > 12) {
			endHour = endHour - 12;
			endMeridien = MeridiemEnum.PM;
		} else if (endHour === 12 && endMinute <= 59) {
			endHour = 12;
			endMeridien = MeridiemEnum.PM;
		}
	}

	// for AM
	if (hour === 12 && meridien === MeridiemEnum.AM) {
		if (endHour > 12) {
			endHour = endHour - 12;
			endMeridien = MeridiemEnum.AM;
		} else if (endHour === 12) {
			endHour = 12;
			endMeridien = MeridiemEnum.AM;
		}
	}

	// Format end hours and minutes with leading zeros if needed
	const formattedEndHour = endHour < 10 ? `0${endHour}` : `${endHour}`;
	const formattedEndMinute = endMinute < 10 ? `0${endMinute}` : `${endMinute}`;

	// Create end time string
	const endTime = `${formattedEndHour}:${formattedEndMinute} ${endMeridien}`;

	return { startTime, endTime };
};

export const hourSlotInputValidation = (
	e: React.ChangeEvent<HTMLInputElement>,
	field: ControllerRenderProps<{ hour: string; minute: string }, "hour">
) => {
	const rawValue = e.target.value;
	const filteredValue = rawValue.replace(/[^0-9]/g, "");
	const numValue = Number(filteredValue);

	// If the filtered value is empty, clear the field
	if (filteredValue === "") {
		field.onChange({
			...e,
			target: {
				...e.target,
				value: "",
			},
		});
		return;
	}

	if (numValue >= 2 && numValue <= 9) {
		let formattedValue = filteredValue;
		if (filteredValue.length === 1) {
			formattedValue = "0" + filteredValue;
		}
		field.onChange({
			...e,
			target: {
				...e.target,
				value: formattedValue,
			},
		});
	} else if (numValue === 0 || numValue === 1) {
		field.onChange({
			...e,
			target: {
				...e.target,
				value: filteredValue,
			},
		});
	} else if (numValue === 10 || numValue === 11 || numValue === 12) {
		field.onChange({
			...e,
			target: {
				...e.target,
				value: filteredValue,
			},
		});
	}
};

export const minuteSlotInputValidation = (
	e: React.ChangeEvent<HTMLInputElement>,
	field: ControllerRenderProps<{ hour: string; minute: string }, "minute">
) => {
	const rawValue = e.target.value;
	const filteredValue = rawValue.replace(/[^0-9]/g, "");
	const numValue = Number(filteredValue);

	// If the filtered value is empty, clear the field
	if (filteredValue === "") {
		field.onChange({
			...e,
			target: {
				...e.target,
				value: "",
			},
		});
		return;
	}

	if (filteredValue.length === 1) {
		if (numValue >= 6) {
			return;
		} else {
			field.onChange({
				...e,
				target: {
					...e.target,
					value: filteredValue,
				},
			});
		}
	} else {
		field.onChange({
			...e,
			target: {
				...e.target,
				value: filteredValue,
			},
		});
	}
};

export const generateApplyWeek = (inputDate: string | Date): string[] => {
	// Parse the input date if it's a string
	const targetDate =
		typeof inputDate === "string" ? new Date(inputDate) : new Date(inputDate);

	// Get the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
	const targetDay = targetDate.getDay();

	// Calculate the Monday of the week containing the target date
	// If it's Sunday (0), go back 6 days to get Monday
	// Otherwise, go back (day - 1) days
	const mondayOffset = targetDay === 0 ? -6 : 1 - targetDay;

	// Create a new date object for Monday
	const monday = new Date(targetDate);
	monday.setDate(targetDate.getDate() + mondayOffset);

	// Generate array with all 7 days of the week as formatted strings
	const days: string[] = [];
	for (let i = 0; i < 7; i++) {
		const day = new Date(monday);
		day.setDate(monday.getDate() + i);

		// Format as yyyy-mm-dd
		const year = day.getFullYear();
		// getMonth() is 0-indexed, so add 1 and pad with leading zero if needed
		const month = String(day.getMonth() + 1).padStart(2, "0");
		// getDate() returns day of month, pad with leading zero if needed
		const date = String(day.getDate()).padStart(2, "0");

		days.push(`${year}-${month}-${date}`);
	}

	return days;
};

export const appWriteTimeFormat = (
	incomingTime: string,
	incomingDate: string
): string => {
	// incoming time is in the format "hh-mm meridien", eg: 08:15 PM
	// incoming date is in the format "yyyy-mm-dd", eg: 2025-12-29

	const time = incomingTime.split(" ");
	const [timePart, meridien] = time;
	const hoursMinutes = timePart.split(":");

	const [hour, minute] = hoursMinutes;

	let hours24 = Number(hour);

	if (meridien === MeridiemEnum.PM && Number(hour) !== 12) {
		hours24 += 12;
	} else if (meridien === MeridiemEnum.AM && Number(hour) === 12) {
		hours24 = 0;
	}

	const formattedHours = hours24.toString().padStart(2, "0");
	const formattedMinutes = minute.toString().padStart(2, "0");

	// converting to format - "2025-12-29T20:15:00.000+05:30"

	const finalString = `${incomingDate} ${formattedHours}:${formattedMinutes}:00 +05:30`;

	return finalString;
};

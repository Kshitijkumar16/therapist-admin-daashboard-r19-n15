import {
	ShortDayType,
	ShortMonthType,
	RelativeToToday,
	LongMonthType,
	LongDayType,
	ScheduleArrayType,
	SlotType,
} from "@/types";
import { clsx, type ClassValue } from "clsx";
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
	const hours = date.getHours().toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");
	const seconds = date.getSeconds().toString().padStart(2, "0");
	return `${hours}:${minutes}:${seconds}`;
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
	const months = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];

	const appwriteDate = new Date(date);
	const month = months[appwriteDate.getMonth()];
	const day = String(appwriteDate.getDate()).padStart(2, "0");
	const year = appwriteDate.getFullYear();

	return `${month} ${day}, ${year}`;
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
		days.push(day);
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
export const appFormatDate = (date: Date | null): string => {
	if (date === null) return ``;

	const year = date.getFullYear();
	// to adjust 0 value for January, make it 1
	const month = 1 + date.getMonth();
	const day = date.getDate();
	return `${year}-${month}-${day}`;
};

export const extractAppTime = (date: Date): string => {
	const hours = date.getHours().toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");
	const seconds = date.getSeconds().toString().padStart(2, "0");

	return `${hours}:${minutes}:${seconds}`;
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

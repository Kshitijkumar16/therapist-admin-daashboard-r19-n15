import { DayType, MonthType, RelativeToToday } from "@/types";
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
export const getMonthType = (monthNumber: number): MonthType => {
	const monthMap: Record<number, MonthType> = {
		0: "January",
		1: "February",
		2: "March",
		3: "April",
		4: "May",
		5: "June",
		6: "July",
		7: "August",
		8: "September",
		9: "October",
		10: "November",
		11: "December",
	};
	return monthMap[monthNumber];
};

// used in schedule generation
export const getDayType = (dayNumber: number): DayType => {
	const dayMap: Record<number, DayType> = {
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
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
	];
	const months = [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec",
	];
	const dayName = daysOfWeek[date.getDay()];
	const day = date.getDate().toString().padStart(2, "0");
	const month = months[date.getMonth()];
	return `${dayName}, ${day} ${month}`;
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
	if (new Date().getDate() > dateNumber) temp = "past";
	if (new Date().getDate() === dateNumber) temp = "today";
	if (new Date().getDate() < dateNumber) temp = "future";
	return temp;
};

// used everywhere
export const appFormatDate = (date: Date): string => {
	const year = date.getFullYear();
	const month = date.getMonth();
	const day = date.getDate();
	return `${year}-${month}-${day}`;
};

export const extractAppTime = (date: Date): string => {
	const hours = date.getHours().toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");
	const seconds = date.getSeconds().toString().padStart(2, "0");

	return `${hours}:${minutes}:${seconds}`;
};

// idk - delete later
export const formatDay = (
	date: Date
): {
	dayName: DayType;
	stringDayNumber: string;
	monthName: MonthType;
	isToday: boolean;
} => {
	const today = new Date();

	const isToday =
		date.getDate() === today.getDate() &&
		date.getDay() === today.getDay() &&
		date.getMonth() === today.getMonth();

	const dayName = getDayType(date.getDay());
	const dayNumber = date.getDate();
	var stringDayNumber = "";
	const monthName = getMonthType(date.getMonth());

	if (dayNumber < 10) {
		stringDayNumber = "0" + String(dayNumber);
	}

	return { dayName, stringDayNumber, monthName, isToday };
};

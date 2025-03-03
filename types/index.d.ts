declare type TargetType = "/login" | "/onboarding" | "/dashboard";

declare type DashActiveTab = "mantra" | "appointments" | "learnings";

declare type ProfilePersonalFilter =
	| "Your mantras"
	| "Your learnings"
	| "Memories made"
	| "The journey";

declare type ProfileDataFilters = "Appointments" | "Purchases";

declare type RelativeToToday = "past" | "today" | "future";

declare type DayType = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

declare type MonthType =
	| "January"
	| "February"
	| "March"
	| "April"
	| "May"
	| "June"
	| "July"
	| "August"
	| "September"
	| "October"
	| "November"
	| "December";

declare interface ScheduleType {
	date: string;
	slot_number: number;
	slot_start_time: string;
	slot_end_time: string;
}

declare interface WorkDayType {
	day: DayType;
	dayNumber: string;
	month: MonthType;
	relativity: RelativeToToday;
}

export interface GetSchedulesRequest {
	workDays: WorkDayType[];
}

export interface GetSchedulesResponse {
	data: ScheduleType[];
}

declare type UpcomingScheduleSubTab =
	| "Stats & info"
	| "Quick actions"
	| "Rest days"
	| null;

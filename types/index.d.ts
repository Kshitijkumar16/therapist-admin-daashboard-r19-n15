declare type TargetType = "/login" | "/onboarding" | "/dashboard";

declare type DashActiveTab = "mantra" | "appointments" | "learnings";

declare type ProfilePersonalFilter =
	| "Your mantras"
	| "Your learnings"
	| "Memories made"
	| "The journey";

declare type ProfileDataFilters = "Appointments" | "Purchases";

declare type RelativeToToday = "past" | "today" | "future";

declare type ShortDayType =
	| "mon"
	| "tue"
	| "wed"
	| "thu"
	| "fri"
	| "sat"
	| "sun";
declare type LongDayType =
	| "monday"
	| "tuesday"
	| "wednesday"
	| "thursday"
	| "friday"
	| "saturday"
	| "sunday";

declare type ShortMonthType =
	| "jan"
	| "feb"
	| "mar"
	| "apr"
	| "may"
	| "jun"
	| "jul"
	| "aug"
	| "sep"
	| "oct"
	| "nov"
	| "dec";
declare type LongMonthType =
	| "january"
	| "february"
	| "march"
	| "april"
	| "may"
	| "june"
	| "july"
	| "august"
	| "september"
	| "october"
	| "november"
	| "december";

declare interface SlotType {
	slotLive: boolean;
	slot_number?: number;
	slot_start_time: string;
	slot_end_time: string;
	slot_status: "booked" | "available";
	bookedByUserName?: string;
	appointmentId?: string;
	slotMadeLiveOn?: string;
	$createdAt?: string;
	$id?: string;
	localId?: string;
}

declare interface ScheduleArrayType {
	date: string;
	dayLive: { value: boolean | undefined };
	slots: SlotType[];
}

declare interface WorkDayType {
	day: LongDayType;
	dayNumber: string;
	month: MonthType;
	relativity: RelativeToToday;
	appWriteDate: string;
}

export interface GetSchedulesRequest {
	workDays: WorkDayType[];
}

export interface GetSchedulesResponse {
	data: ScheduleArrayType[];
}

declare type UpcomingScheduleSubTab =
	| "Stats & info"
	| "Quick actions"
	| "Rest days"
	| null;

declare type ModifyScheduleSubTab = "Information" | "Slot length" | null;

declare type NavTabsTitles =
	| "Dashboard"
	| "Appointments"
	| "Schedule"
	| "Clients"
	| "Revenue"
	| "Team"
	| "Events"
	| "Settings";

declare type ScheduleDrawerType = "create" | "modify";

declare type SlotLengthValue = 30 | 45 | 60 | null;

declare type MeridiemType = "AM" | "PM";

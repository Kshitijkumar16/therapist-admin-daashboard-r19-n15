import { ImageProps, StaticImageData } from "next/image";
import images from "./images";
import icons from "./icons";
import {
	ModifyScheduleSubTab,
	NavTabsTitles,
	ShortDayType,
	SlotLengthValue,
	UpcomingScheduleSubTab,
} from "@/types";

export const DASHBOARDPAGE_URL = "/dashboard";
export const PROFILEPAGE_URL = "/profile";
export const CREATEPAGE_URL = "/create";

export const DashboardTabs: {
	title: NavTabsTitles;
	icon: StaticImageData;
	href: string;
}[] = [
	{ title: "Dashboard", icon: icons.dashboard, href: "/dashboard" },
	{ title: "Appointments", icon: icons.bookmark, href: "/appointments" },
	{ title: "Schedule", icon: icons.calendar, href: "/schedule" },
	{ title: "Clients", icon: icons.clients, href: "/clients" },
	{ title: "Revenue", icon: icons.revenue, href: "/revenue" },
	{ title: "Team", icon: icons.team, href: "/team" },
	{ title: "Events", icon: icons.events, href: "/events" },
	{ title: "Settings", icon: icons.settings, href: "/settings" },
];

interface ProfileDataInterface {
	title: string;
	time: string;
	status: "cancelled" | "done" | "upcoming" | "rescheduled";
	value: string;
	desc: string;
	longDesc: string;
	date: string;
	img: StaticImageData;
}

export const ProfileFillerData: ProfileDataInterface[] = [
	{
		title: "Lorem ipsum",
		status: "upcoming",
		time: "14:00 - 14:45",
		value: " dolor",
		desc: "sit amet consectetur adipisicing elit.",
		longDesc:
			"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident aut distinctio dolore temporibus nihil nemo qui beatae eos molestias similique.",
		date: "12-02-25",
		img: images.mg4,
	},
	{
		title: "Lorem ipsum",
		status: "done",
		time: "13:00 - 13:45",
		value: " dolor",
		desc: "sit amet consectetur adipisicing elit.",
		longDesc:
			"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident aut distinctio dolore temporibus nihil nemo qui beatae eos molestias similique.",
		date: "05-02-25",
		img: images.mg5,
	},
	{
		title: "Lorem ipsum",
		status: "done",
		time: "14:00 - 14:45",
		value: " dolor",
		desc: "sit amet consectetur adipisicing elit.",
		longDesc:
			"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident aut distinctio dolore temporibus nihil nemo qui beatae eos molestias similique.",
		date: "29-01-25",
		img: images.mg6,
	},
	{
		title: "Lorem ipsum",
		status: "rescheduled",
		time: "15:00 - 15:45",
		value: " dolor",
		desc: "sit amet consectetur adipisicing elit.",
		longDesc:
			"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident aut distinctio dolore temporibus nihil nemo qui beatae eos molestias similique.",
		date: "16-01-25",
		img: images.mg8,
	},
	{
		title: "Lorem ipsum",
		status: "cancelled",
		time: "16:00 - 16:45",
		value: " dolor",
		desc: "sit amet consectetur adipisicing elit.",
		longDesc:
			"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident aut distinctio dolore temporibus nihil nemo qui beatae eos molestias similique.",
		date: "08-01-25",
		img: images.mg9,
	},
];

export const Features: {
	heading: string;
	desc: string;
	img: StaticImageData | undefined;
	attributes: string[];
}[] = [
	{
		heading: "Stats & info throughtout their therapy journey",
		desc: "Used by Duolingo. Shows realtime info and builds trust, adds a feeling of progress right from the start and also sets a goal. ",
		img: images.duoStats,
		attributes: ["Gamification", "Sets clear goals", "Feelings of progress"],
	},
	{
		heading: "Memories (pictures) / Milestones Gallery ",
		desc: "Used by Google itself. Photos from events, sessions, external activites, etc. Collaege of different memories.",
		img: images.googlePhotos,
		attributes: ["Emotional impact", "Visual storytelling"],
	},
	{
		heading: "Each week's learning / eventually a list of learnings",
		desc: "Used by Spotify. Real time and instantaneous trust building",
		img: images.learnings,
		attributes: ["Tracks progress", "Reflections & reminicing"],
	},
	{
		heading: "Mottos and affirmations (by you) / eventual list",
		desc: "Like an Instagram bio. How we usually keep a sticky note besides a mirror or bed.",
		img: images.motto,
		attributes: ["Personalization", "Perceived personal attention"],
	},
	{
		heading: "Daily check ins and to do list for clients",
		desc: "Like an Instagram bio. How we usually keep a sticky note besides a mirror or bed.",
		img: images.notion,
		attributes: ["Personalization", "Gamification", "Continuous progress"],
	},
	{
		heading: "Course / journey progress dashboard",
		desc: "Used by Duolingo. Adds a sense of achievement and motivates clients to stay engaged.",
		img: images.shadcn,
		attributes: ["Gamification", "Keeps motivated"],
	},
	{
		heading: "Resource library / self care tools",
		desc: "Your resources for a specific client, can be personal / general.",
		img: undefined,
		attributes: ["Self improvement"],
	},
	{
		heading: "Community Forum and Support Groups",
		desc: "Optional. For clients to connect, share experiences, and find peer support.",
		img: undefined,
		attributes: ["Community", "Peer support"],
	},
];

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const monthNames = [
	"january",
	"february",
	"march",
	"april",
	"may",
	"june",
	"july",
	"august",
	"september",
	"october",
	"november",
	"december",
];

export const UpcomingScheduleTabs: {
	title: string;
	value: UpcomingScheduleSubTab;
}[] = [
	{ title: "Stats & info", value: "Stats & info" },
	{ title: "Rest days", value: "Rest days" },
	{ title: "Quick actions", value: "Quick actions" },
];

export const ModifyScheduleTabs: {
	title: string;
	value: ModifyScheduleSubTab;
}[] = [
	{ title: "Information", value: "Information" },
	{ title: "Slot length", value: "Slot length" },
];

export const ScheduleWeek: ShortDayType[] = [
	"mon",
	"tue",
	"wed",
	"thu",
	"fri",
	"sat",
	"sun",
];

export const SlotLengths: { title: string; value: SlotLengthValue }[] = [
	{ title: "30 mins", value: 30 },
	{ title: "45 mins", value: 45 },
	{ title: "60 mins", value: 60 },
];

export enum MeridiemEnum {
	AM = "AM",
	PM = "PM",
}

export enum localSlotIDEnum {
	newSlot = "new_slot",
}

export enum ScheduleApplyType {
	singleDay = "single_day",
	entireWeek = "entire_week",
}

export enum ScheduleSaveType {
	savePause = "s&pause",
	saveLive = "s&makelive",
}

import { UpcomingScheduleSubTab } from "@/types";
import { create } from "zustand";

type ScheduleTabsType = {
	activeTab: UpcomingScheduleSubTab;
	setTab: (value: UpcomingScheduleSubTab) => void;
};

export const useScheduleTabs = create<ScheduleTabsType>()((set) => ({
	activeTab: "Stats & info",
	setTab: (value) => set(() => ({ activeTab: value })),
}));

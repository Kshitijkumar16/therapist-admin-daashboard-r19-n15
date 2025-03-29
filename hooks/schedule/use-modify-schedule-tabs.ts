import { ModifyScheduleSubTab, UpcomingScheduleSubTab } from "@/types";
import { create } from "zustand";

type ModifyScheduleTabsType = {
	activeTab: ModifyScheduleSubTab;
	setTab: (value: ModifyScheduleSubTab) => void;
};

export const useModifyScheduleTabs = create<ModifyScheduleTabsType>()(
	(set) => ({
		activeTab: "Information",
		setTab: (value) => set(() => ({ activeTab: value })),
	})
);

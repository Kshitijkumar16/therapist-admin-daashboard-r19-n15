import { UpcomingScheduleSubTab } from "@/types";
import { create } from "zustand";

type ScheduleDrawerProps = {
	drawer: boolean;
	setDrawer: (value: boolean) => void;
};

export const useModifyScheduleDrawer = create<ScheduleDrawerProps>()((set) => ({
	drawer: true,
	setDrawer: (value) => set(() => ({ drawer: value })),
}));

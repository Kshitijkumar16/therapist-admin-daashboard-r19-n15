import { UpcomingScheduleSubTab } from "@/types";
import { create } from "zustand";

type Props = {
	showTab: boolean;
	setShowTab: (value: boolean) => void;
};

export const useActivateModifyScheduleTab = create<Props>()((set) => ({
	showTab: false,
	setShowTab: (value) => set(() => ({ showTab: value })),
}));

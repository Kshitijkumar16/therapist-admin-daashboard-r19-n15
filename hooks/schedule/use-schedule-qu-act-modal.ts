import { UpcomingScheduleSubTab } from "@/types";
import { create } from "zustand";

type Props = {
	showModal: "live" | "delete" | "pause" | null;
	setShowModal: (value: "live" | "delete" | "pause" | null) => void;
};

export const useScheduleQuickActionsModal = create<Props>()((set) => ({
	showModal: null,
	setShowModal: (value) => set(() => ({ showModal: value })),
}));

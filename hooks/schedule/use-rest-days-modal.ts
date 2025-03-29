import { UpcomingScheduleSubTab } from "@/types";
import { create } from "zustand";

type RestDaysModalProps = {
	modal: boolean;
	setModal: (value: boolean) => void;
};

export const useRestDaysModal = create<RestDaysModalProps>()((set) => ({
	modal: true,
	setModal: (value) => set(() => ({ modal: value })),
}));

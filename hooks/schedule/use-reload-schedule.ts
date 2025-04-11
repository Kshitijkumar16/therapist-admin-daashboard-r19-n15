import { ModifyScheduleSubTab } from "@/types";
import { create } from "zustand";

type Props = {
	reloadSchedule: boolean;
	toggleReloadSchedule: () => void;
};

export const useReloadSchedule = create<Props>()((set) => ({
	reloadSchedule: false,
	toggleReloadSchedule: () =>
		set((prev) => ({ reloadSchedule: !prev.reloadSchedule })),
}));

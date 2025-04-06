import { create } from "zustand";

type Props = {
	isDirty: boolean;
	setIsDirty: (value: boolean) => void;
};

export const useScheduleSetterIsDirty = create<Props>()((set) => ({
	isDirty: false,
	setIsDirty: (value) => set(() => ({ isDirty: value })),
}));

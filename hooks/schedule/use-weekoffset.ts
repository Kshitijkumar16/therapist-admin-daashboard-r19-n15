import { create } from "zustand";

type WeekOffsetType = {
	weekOffset: number;
	incOffset: () => void;
	decOffset: () => void;
};

export const useWeekOffset = create<WeekOffsetType>()((set) => ({
	weekOffset: 0,
	incOffset: () => set((state) => ({ weekOffset: state.weekOffset + 1 })),
	decOffset: () =>
		set((state) => {
			if (state.weekOffset >= 2) {
				return { weekOffset: state.weekOffset - 1 };
			} else {
				return { weekOffset: 0 };
			}
		}),
}));

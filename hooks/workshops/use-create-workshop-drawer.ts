import { create } from "zustand";

type Props = {
	drawer: boolean;
	setDrawer: (value: boolean) => void;
};

export const useCreateWorkshopDrawer = create<Props>()((set) => ({
	drawer: true,
	setDrawer: (value) => set(() => ({ drawer: value })),
}));

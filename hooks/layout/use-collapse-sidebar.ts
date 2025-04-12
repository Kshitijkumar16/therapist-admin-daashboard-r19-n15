import { create } from "zustand";

type Props = {
	collapse: boolean;
	toggleCollapse: () => void;
};

export const useCollapseSidebar = create<Props>()((set) => ({
	collapse: false,
	toggleCollapse: () => set((prev) => ({ collapse: !prev.collapse })),
}));

import { create } from "zustand";

type Props = {
	idClicked: string | null;
	setIdClicked: (value: string | null) => void;
};

export const useIdClicked = create<Props>()((set) => ({
	idClicked: null,
	setIdClicked: (value) => set(() => ({ idClicked: value })),
}));

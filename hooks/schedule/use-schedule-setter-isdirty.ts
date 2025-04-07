import { create } from "zustand";

type Props = {
	isScheduleDirty: boolean;
	isDeleteDirty: boolean;
	setIsScheduleDirty: (value: boolean) => void;
	setIsDeleteDirty: (value: boolean) => void;
};

export const useScheduleSetterIsDirty = create<Props>()((set) => ({
	isScheduleDirty: false,
	isDeleteDirty: false,
	setIsScheduleDirty: (value) => set(() => ({ isScheduleDirty: value })),
	setIsDeleteDirty: (value) => set(() => ({ isDeleteDirty: value })),
}));

import { create } from "zustand";

const UserStore = create((set) => ({
    user: null,
    actions: {
        setUser: (user) => set(() => ({ user })),
    },
}));

export const useUser = () => UserStore((state) => state.user);
export const useUserActions = () => UserStore((state) => state.actions);

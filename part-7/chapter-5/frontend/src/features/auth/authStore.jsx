import { create } from "zustand";
import { setToken } from "../../utils/api";

const USER_STORAGE_KEY = "blogUserLogin";

const useAuthStore = create((set) => ({
    user: null,
    actions: {
        restoreUser: () => {
            const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
            if (!savedUser) return;
            const parsedUser = JSON.parse(savedUser);
            setToken(parsedUser.token);
            set(() => ({
                user: parsedUser,
            }));
        },
        login: (loggedInUser) => {
            window.localStorage.setItem(
                USER_STORAGE_KEY,
                JSON.stringify(loggedInUser),
            );
            setToken(loggedInUser.token);
            set(() => ({ user: loggedInUser }));
        },
        logout: () => {
            window.localStorage.removeItem(USER_STORAGE_KEY);
            setToken(null);
            set(() => ({ user: null }));
        },
    },
}));

export const useUser = () => useAuthStore((state) => state.user);
export const useUserActions = () => useAuthStore((state) => state.actions);

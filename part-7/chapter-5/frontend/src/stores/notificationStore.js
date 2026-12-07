import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

const MESSAGE_TIMEOUT_MS = 3000;
let timeoutId = null;

export const useNotificationStore = create((set) => ({
    message: "",
    isError: false,
    actions: {
        showMessage: (message, isError = false) => {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }

            timeoutId = setTimeout(() => {
                set({ message: message, isError: isError });
                timeoutId = null;
            }, MESSAGE_TIMEOUT_MS);
        },

        clearMessage: () => {
            if (timeoutId) {
                clearTimeout(timeoutId);
                timeoutId = null;
            }

            set({ message: "", isError: false });
        },
    },
}));

export const useNotification = () =>
    useNotificationStore(
        useShallow((state) => ({
            message: state.message,
            isError: state.isError,
        })),
    );

export const useNotificationActions = () =>
    useNotificationStore((state) => state.actions);

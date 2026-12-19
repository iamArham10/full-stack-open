import { createContext, useState } from "react";

const NotificationContext = createContext();

export default NotificationContext;

let TIMEOUT_ID = null;
const NOTIFICATION_TIME_MS = 3000;

export const NotificationContextProvider = (props) => {
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);

    const showMessage = (message, isError = false) => {
        if (TIMEOUT_ID) {
            clearTimeout(TIMEOUT_ID);
            TIMEOUT_ID = null;
        }

        setMessage(message);
        setIsError(isError);

        TIMEOUT_ID = setTimeout(() => {
            setMessage("");
            setIsError(false);
            TIMEOUT_ID = null;
        }, NOTIFICATION_TIME_MS);
    };

    const value = {
        message,
        isError,
        notificationActions: {
            showMessage,
        },
    };

    return (
        <NotificationContext.Provider value={value}>
            {props.children}
        </NotificationContext.Provider>
    );
};

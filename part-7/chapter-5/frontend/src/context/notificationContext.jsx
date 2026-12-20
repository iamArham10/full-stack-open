import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

const NotificationContext = createContext();

export default NotificationContext;

const NOTIFICATION_TIME_MS = 3000;

export const NotificationContextProvider = (props) => {
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const showMessage = useCallback((message, isError = false) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setMessage(message);
        setIsError(isError);

        timeoutRef.current = setTimeout(() => {
            setMessage("");
            setIsError(false);
            timeoutRef.current = null;
        }, NOTIFICATION_TIME_MS);
    }, []);

    const notificationActions = useMemo(() => ({ showMessage }), [showMessage]);

    const value = useMemo(
        () => ({
            message,
            isError,
            notificationActions,
        }),
        [message, isError, notificationActions],
    );

    return (
        <NotificationContext.Provider value={value}>
            {props.children}
        </NotificationContext.Provider>
    );
};

export function useNotification() {
    const ctx = useContext(NotificationContext);
    if (ctx === undefined) {
        throw new Error(
            "UseNotification must be inside the <NotificationProvider>",
        );
    }

    return ctx;
}

import { Alert } from "@mui/material";
import NotificationContext from "../context/notificationContext";
import { useContext } from "react";

export default function Notification() {
    const { message, isError } = useContext(NotificationContext);

    if (message === "") {
        return null;
    }

    return (
        <Alert
            style={{ marginTop: 10, marginBottom: 10 }}
            severity={isError ? "error" : "success"}
        >
            {message}
        </Alert>
    );
}

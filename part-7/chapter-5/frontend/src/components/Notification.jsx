import { Alert } from "@mui/material";
import { useNotification } from "../context/notificationContext";

export default function Notification() {
    const { message, isError } = useNotification();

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

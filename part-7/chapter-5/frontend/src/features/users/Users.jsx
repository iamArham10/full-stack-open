import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";
import { useEffect, useState } from "react";
import { getAllUsers } from "./users.js";
import { useNotificationActions } from "../../stores/notificationStore.js";
import { useUser } from "../auth/authStore.jsx";
import { Link } from "react-router-dom";

export default function Users() {
    const [users, setUsers] = useState([]);
    const { showMessage } = useNotificationActions();
    const user = useUser();

    useEffect(() => {
        async function getUsers() {
            if (!user) return;
            try {
                const users = await getAllUsers();
                setUsers(users);
            } catch {
                showMessage("Can't display users right now", true);
            }
        }

        getUsers();
    }, [user, showMessage]);

    if (!user) {
        return <p>Please log in to see users!</p>;
    }

    return (
        <>
            <h2>Users</h2>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Username</TableCell>
                            <TableCell>Blogs</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map((u) => (
                            <TableRow key={u.id}>
                                <TableCell>
                                    <Link to={`/users/${u.id}`}>{u.name}</Link>
                                </TableCell>
                                <TableCell>{u.username}</TableCell>
                                <TableCell>{u.blogCount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}

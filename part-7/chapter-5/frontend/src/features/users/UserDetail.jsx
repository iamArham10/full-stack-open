import { useState } from "react";
import { useNotificationActions } from "../../stores/notificationStore";
import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { useUser } from "../auth/authStore";
import { getUserDetail } from "./users";

export default function UserDetail() {
    const { id } = useParams();
    const [blogs, setBlogs] = useState([]);
    const [userDetail, setUserDetail] = useState("");
    const { showMessage } = useNotificationActions();
    const user = useUser();

    useEffect(() => {
        async function fetchUserDetail() {
            if (!user) return;
            try {
                const { blogs, ...rest } = await getUserDetail(id);
                setBlogs(blogs);
                setUserDetail(rest);
            } catch {
                showMessage("Can't show user detail");
            }
        }
        fetchUserDetail();
    }, [user, id, showMessage]);

    if (!user) {
        return <p>Please login to see this user!</p>;
    }

    return (
        <>
            <h2>{userDetail.name}</h2>
            <ul>
                {blogs.map((b) => (
                    <li key={b.id}>
                        <Link to={`/blogs/${b.id}`}>{b.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}

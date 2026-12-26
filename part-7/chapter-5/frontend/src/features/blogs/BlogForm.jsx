import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBlogsActions } from "../../stores/blogStore";
import { useNotificationActions } from "../../stores/notificationStore";

const formStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.5rem",
};

export default function BlogForm() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [url, setUrl] = useState("");
    const navigate = useNavigate();
    const { createBlog } = useBlogsActions();
    const { showMessage } = useNotificationActions();

    const handleAddBlog = async (event) => {
        event.preventDefault();
        try {
            await createBlog({ title, author, url });
            navigate("/");
        } catch {
            showMessage("Can't create blog right now");
        }
    };

    return (
        <div>
            <form onSubmit={handleAddBlog} style={formStyle}>
                <TextField
                    label="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <TextField
                    label="author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
                <TextField
                    label="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
                <Button type="submit">add</Button>
            </form>
        </div>
    );
}
